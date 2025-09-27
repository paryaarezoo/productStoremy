# ProductStoremy

یک پروژه Angular برای نمایش سایت رستوران با ساختار ماژولار و کامپوننتی.

## ساختار پروژه

- **src/app/shared/interface/**: اینترفیس‌های TypeScript برای مدل داده‌ها
- **src/app/shared/component/**: کامپوننت‌های اشتراکی (مثل hero, about, blog و ...)
- **src/app/layout/**: اجزای لایه‌بندی (header, footer)
- **public/**: تصاویر، فونت‌ها و فایل‌های استاتیک

## شروع سریع

1. نصب وابستگی‌ها:
   ```powershell
   npm install
   ```
2. اجرای پروژه:
   ```powershell
   npm start
   ```
3. پروژه روی آدرس `http://localhost:4200` اجرا خواهد شد.

## نکات توسعه
- برای افزودن اینترفیس جدید، فایل را در مسیر `src/app/shared/interface/` قرار دهید.
- برای افزودن کامپوننت جدید، از Angular CLI استفاده کنید و در مسیر مناسب قرار دهید.
- تصاویر و فایل‌های استاتیک را در پوشه `public/` قرار دهید.

## دستورات متداول
- اجرای تست‌ها:
  ```powershell
  npm test
  ```
- بیلد پروژه:
  ```powershell
  npm run build
  ```

## وابستگی‌های اصلی
- Angular
- Bootstrap
- FontAwesome

---

هرگونه سوال یا مشکل را می‌توانید در Issues پروژه مطرح کنید.

---

# راهنمای اصلی Angular (انگلیسی)

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.2.20.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
