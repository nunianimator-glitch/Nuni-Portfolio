# Nuni Portfolio

เว็บไซต์ Portfolio เริ่มต้น สร้างด้วย [Astro](https://astro.build/) และ TypeScript แบบ strict

## วิธีเปิดเว็บไซต์บน Windows

1. เปิด PowerShell หรือ Terminal
2. เข้าโฟลเดอร์โปรเจกต์:

   ```powershell
   cd "D:\Portfolio\Nuni-Portfolio"
   ```

3. ติดตั้ง dependencies (ทำครั้งแรก หรือเมื่อ `package.json` เปลี่ยน):

   ```powershell
   npm.cmd install
   ```

4. เปิด Development Server:

   ```powershell
   npm.cmd run dev
   ```

5. เปิด URL ที่แสดงใน Terminal โดยปกติคือ `http://localhost:4321/`
6. เมื่อต้องการหยุด Server ให้กลับมาที่ Terminal แล้วกด `Ctrl+C`

> โปรเจกต์นี้ใช้ `npm.cmd` เพราะ PowerShell ของเครื่องอาจบล็อกไฟล์ `npm.ps1`

## คำสั่งที่ใช้บ่อย

| คำสั่ง | ใช้สำหรับ |
| --- | --- |
| `npm.cmd install` | ติดตั้ง dependencies |
| `npm.cmd run dev` | เปิดเว็บสำหรับพัฒนาในเครื่อง |
| `npm.cmd run build` | สร้างไฟล์เว็บไซต์สำหรับใช้งานจริงไว้ใน `dist/` |
| `npm.cmd run preview` | ทดลองเปิดผลลัพธ์จากการ Build |

## โครงสร้างหลัก

```text
public/                ไฟล์สาธารณะ เช่น รูปภาพและ favicon
src/pages/             หน้าเว็บไซต์
src/pages/index.astro  หน้าแรก
astro.config.mjs       การตั้งค่าของ Astro
tsconfig.json          การตั้งค่า TypeScript
```

โปรเจกต์นี้ยังไม่ได้ Deploy หรือเผยแพร่ออนไลน์
