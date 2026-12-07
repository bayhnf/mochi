#!/usr/bin/env python3
"""Read-only evdev adapter. Emits hand/movement pulses, never text or key codes.
Requires read access to keyboard/mouse event devices. Does not elevate itself.
"""
import glob, os, select, struct, time, json
EVENT = struct.Struct('@llHHi')
LEFT = {1,2,3,4,5,6,15,16,17,18,19,20,29,30,31,32,33,34,42,44,45,46,47,48,56,57}
def emit(kind, **kw):
    print(json.dumps(dict(type=kind, **kw)), flush=True)
def bitmap_has(text, code):
    words = text.split()[::-1]
    width = struct.calcsize("L") * 8
    index, bit = divmod(code, width)
    return index < len(words) and bool(int(words[index], 16) & (1 << bit))

def mouse_button_event(code, value):
    if not (272 <= code <= 279):
        return None
    button = 'right' if code == 273 else 'middle' if code == 274 else 'left'
    if value == 1:
        return ('click', {'button': button})
    if value == 0:
        return ('mouseup', {'button': button})
    return None

def run():
    devices, buffers = {}, {}
    last_scan = last_move = 0
    ready = False
    while True:
        now = time.monotonic()
        if now-last_scan > 3:
            last_scan = now
            for p in glob.glob('/dev/input/event*'):
                if p in devices.values(): continue
                try:
                    # Only keyboards, mice and touchpads; no exclusive grabs.
                    name = os.path.basename(p)
                    with open('/sys/class/input/'+name+'/device/capabilities/ev') as f:
                        bits = int(f.read().replace(' ', '').strip(), 16)
                    if not (bits & (1 << 1)): continue
                    with open('/sys/class/input/'+name+'/device/capabilities/key') as f:
                        key_bits = f.read()
                    if not any(bitmap_has(key_bits, c) for c in (30,272,330)): continue
                    fd = os.open(p, os.O_RDONLY | os.O_NONBLOCK)
                    devices[fd] = p
                    buffers[fd] = b''
                except (OSError, ValueError): pass
            if not devices:
                emit('error')
                return
            if not ready: emit('ready'); ready=True
        readable, _, _ = select.select(list(devices), [], [], 0.2)
        for fd in readable:
            try:
                data = os.read(fd, EVENT.size*64)
                if not data: raise OSError()
                data = buffers[fd] + data
                offset = 0
                while len(data)-offset >= EVENT.size:
                    _, _, kind, code, value = EVENT.unpack_from(data,offset)
                    offset += EVENT.size
                    if kind == 1:
                        if code < 256 and value in (1, 2):
                            emit('key', hand='left' if code in LEFT else 'right')
                        elif 272 <= code <= 279:
                            btn_evt = mouse_button_event(code, value)
                            if btn_evt:
                                kind_name, payload = btn_evt
                                emit(kind_name, **payload)
                    elif kind in (2,3) and time.monotonic()-last_move > .04:
                        last_move = time.monotonic()
                        emit('scroll' if kind == 2 and code in (6,8,11,12) else 'move')
                buffers[fd] = data[offset:]
            except OSError:
                os.close(fd);devices.pop(fd,None);buffers.pop(fd,None)
if __name__ == '__main__':
    try: run()
    except (KeyboardInterrupt, BrokenPipeError): pass
