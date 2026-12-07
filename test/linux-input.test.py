import importlib.util
import pathlib
import struct
import unittest

path = pathlib.Path(__file__).resolve().parents[1] / 'helpers/linux-input.py'
spec = importlib.util.spec_from_file_location('linux_input', path)
adapter = importlib.util.module_from_spec(spec)
spec.loader.exec_module(adapter)

class CapabilityTests(unittest.TestCase):
    def test_keyboard_vs_power_button(self):
        self.assertTrue(adapter.bitmap_has('40000000', 30))
        self.assertFalse(adapter.bitmap_has('100000', 30))
    def test_high_mouse_bitmap(self):
        width = struct.calcsize('L') * 8
        index, bit = divmod(272, width)
        bitmap = ' '.join([hex(1 << bit)[2:]] + ['0'] * index)
        self.assertTrue(adapter.bitmap_has(bitmap, 272))
        self.assertFalse(adapter.bitmap_has(bitmap, 30))
    def test_mouse_button_press_and_release(self):
        self.assertEqual(adapter.mouse_button_event(272, 1), ('click', {'button': 'left'}))
        self.assertEqual(adapter.mouse_button_event(272, 0), ('mouseup', {'button': 'left'}))
        self.assertEqual(adapter.mouse_button_event(273, 1), ('click', {'button': 'right'}))
        self.assertEqual(adapter.mouse_button_event(274, 0), ('mouseup', {'button': 'middle'}))
        self.assertIsNone(adapter.mouse_button_event(272, 2))

if __name__ == '__main__': unittest.main()
