export enum BadRequestMessage {
  InValidLoginData = "اطلاعات ارسال شده برای ثبت نام صحیح نمیباشد",
  InValidRegisterData = "اطلاعات ارسال شده برای ورود صحیح نمیباشد",
  SomeError = " خطا رخ داده است ",
  InvalidCategories = "دسته بندی را به درستی وارد کنید",
  AlreadyAccepted = "کامنت مورد نظر قبلا تایید شده است",
  AlreadyRejected = "کامنت مورد نظر قبلا رد شده است",
}

export enum ConflictMessage {
  CategoryTitle = "دسته بندی قبلا ثبت شده است  ",
  Email = "ایمیل تکراری است و توسط شخص دیگری استفاده شده است",
  Phone = " شماره موبایل تکراری است",
  UserName = " نام کاربری تکراری است",
}

export enum AuthMessage {
  NotFoundAccount = "حساب کاربری یافت نشد",
  AlreadyExistAccount = "حساب کاربری با این مشخصات قبلا ایجاد شده است",
  ExpiredCode = "کد منقضی شده است",
  TryAgain = "دوباره تلاش کنید",
  LoginAgain = "دوباره وارد شوید",
  LoginIsRequired = " ثبتنام الزامی است وارد حساب کاربری خود شوید",
  Blocked = "حساب کاربری شما مسدود شده است . با پشتیبانی تماس بگیرید.",
}
export enum NotFoundMessage {
  NotFound = "موردی یافت نشد",
  NotFoundCategory = "دسته بندی یافت نشد",
  NotFoundUser = "کاربر یافت نشد",
  NotFoundPost = "مقاله یافت نشد",
}
export enum ValidationMessage {
  InvalidImageFormat = "فرمت عکس صحیح نمیباشد",
  InvalidEmailFormat = "فرمت ایمیل صحیح نمیباشد",
  InvalidPhoneFormat = "فرمت شماره موبایل صحیح نمیباشد",
}
export enum publicMessage {
  SentOtp = "کد یکبار مصرف ارسال شد ",
  LoggedIn = "با موفقیت وارد حساب کاربری خود شدید",
  Created = "با موفقیت ایجاد شد",
  Deleted = "با موفقیت حذف شد",
  Updated = "با موفقیت بروزرسانی شد",
  Inserted = "با موفقیت درج شد",
  like = "با موفقیت لایک شد",
  Dislike = "لایک برداشته شد  ",
  Bookmark = "ذخیره شد ",
  Unbookmark = "از لیست ذخیره برداشته شد",
  CreatedComment = "نظر شما ثبت شد",
  Followed = "ذنبال شد",
  Unfollow = "از لیست دنبال شدگان حذف شد",
  Blocked = "حساب کاربری با موفقیت مسدود شد",
  Unblocked = "مسدودیت حساب کاربری رفع شد",
}
