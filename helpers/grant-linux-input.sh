#!/usr/bin/env bash
# Optional, temporary device ACL. Run interactively as your normal desktop user.
set -euo pipefail
if [[ $EUID -eq 0 ]]; then echo 'Jalankan sebagai user desktop biasa, bukan root.'; exit 1; fi
command -v setfacl >/dev/null || { echo 'Install paket acl dulu: sudo pacman -S acl'; exit 1; }
shopt -s nullglob
devices=()
for device in /dev/input/event*; do
  if udevadm info --query=property --name="$device" | grep -Eq '^ID_INPUT_(KEYBOARD|MOUSE|TOUCHPAD)=1$'; then devices+=("$device"); fi
done
((${#devices[@]})) || { echo 'Tidak ada keyboard/mouse yang terdeteksi.'; exit 1; }
printf 'Memberi user %s akses baca keyboard/mouse sampai reboot atau perangkat dicabut.\n' "$(id -un)"
printf 'Mochi hanya mengeluarkan sinyal animasi, tetapi izin OS ini memberi akses input ke proses user Anda.\n'
printf 'Perangkat: %s\n' "${devices[@]}"
read -r -p 'Aktifkan izin sementara? [y/N] ' answer
[[ "$answer" == 'y' ]] || exit 0
sudo setfacl -m "u:$(id -un):r" "${devices[@]}"
echo 'Selesai. Pilih Coba input desktop di Mochi. Untuk mencabut: reboot, atau sudo setfacl -x u:USERNAME DEVICE.'
