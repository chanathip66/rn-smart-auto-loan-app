# 🚗 Smart Auto Loan

แอปคำนวณค่างวดรถยนต์ (Car Loan Calculator) — ช่วยวางแผนการเงินก่อนออกรถ คำนวณง่าย รู้ผลไว วางแผนได้อย่างมั่นใจ

สร้างด้วย **React Native + Expo Router** รองรับทั้ง iOS, Android และ Web

---

## 🎥 Preview

<div align="center">

https://github.com/user-attachments/assets/888c1652-27ef-4a1d-8b85-c42848deae4f

</div>

---

## 📱 Screenshots

<div align="center">

| Splash Screen | Calculator Screen |
| :---: | :---: |
| <img src="https://github.com/user-attachments/assets/0a8cf32f-5128-49d0-b454-6a57ebaafb57" width="300" alt="Splash Screen" /> | <img src="https://github.com/user-attachments/assets/a7a60d0e-35cc-4293-81c3-d073b98391d3" width="300" alt="Calculator Screen" /> |
| หน้าต้อนรับแสดงโลโก้ | หน้าคำนวณค่างวดรถ |

</div>

---

## ✨ Features

- หน้า **Splash Screen** แสดงโลโก้แอป พร้อม auto-navigate ไปหน้าคำนวณ
- หน้า **คำนวณค่างวดรถ** พร้อม hero banner โทนน้ำเงินสดใส
- กรอกราคารถ เลือกเงินดาวน์ (5% – 25%) เลือกระยะเวลาผ่อน (24 – 72 งวด)
- กรอกดอกเบี้ยต่อปี แล้วกดปุ่มคำนวณค่างวด
- รองรับ Safe Area ของ iPhone ที่มี Dynamic Island / Notch

---

## 🛠️ Tech Stack

- [Expo](https://expo.dev) `~54`
- [Expo Router](https://docs.expo.dev/router/introduction) `~6` — file-based routing
- [React Native](https://reactnative.dev) `0.81`
- [React](https://react.dev) `19`
- [TypeScript](https://www.typescriptlang.org) `~5.9`
- [expo-image](https://docs.expo.dev/versions/latest/sdk/image) — ภาพประกอบและ banner
- [react-native-safe-area-context](https://github.com/th3rdwave/react-native-safe-area-context) — จัดการ safe area

---

## 🚀 Getting Started

1. ติดตั้ง dependencies

   ```bash
   npm install
   ```

2. รันแอป

   ```bash
   npx expo start
   ```

3. เลือกแพลตฟอร์มที่ต้องการรัน
   - กด `a` เปิด Android
   - กด `i` เปิด iOS (macOS เท่านั้น)
   - กด `w` เปิด Web
   - หรือสแกน QR code ด้วยแอป [Expo Go](https://expo.dev/go)

### รันแบบ Tunnel (ใช้เมื่ออยู่คนละเครือข่าย)

```bash
npx expo start --tunnel
```

---

## 📂 Project Structure

```
rn-smart-auto-loan-app/
├── app/
│   ├── _layout.tsx       # Root layout + StatusBar
│   ├── index.tsx         # Splash / Welcome screen
│   └── input.tsx         # Loan calculator screen
├── assets/
│   ├── banner/           # Hero banner image
│   └── logo/             # App logo
├── app.json              # Expo config
├── package.json
└── tsconfig.json
```

---

## 👤 Author

**Chanathip Chueycherm** (6852D10005)
