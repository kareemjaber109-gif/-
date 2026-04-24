import React from "react";

export function Footer() {
  return (
    <footer className="bg-muted py-12 mt-20 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-xl mb-4 text-primary">شركة الاهرام الحديثة</h3>
            <p className="text-muted-foreground">
              لادوات المعمار و السباكة و الكهرباء و التوريدات. الجودة والثقة منذ التأسيس.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="/plumbing" className="hover:text-primary transition-colors">ادوات سباكة</a></li>
              <li><a href="/electrical" className="hover:text-primary transition-colors">ادوات كهرباء</a></li>
              <li><a href="/construction" className="hover:text-primary transition-colors">ادوات معمار</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">تواصل معنا</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>العنوان: القاهرة، مصر</li>
              <li>هاتف: 01000000000</li>
              <li>بريد الكتروني: info@alahram-modern.com</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} شركة الاهرام الحديثة. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
