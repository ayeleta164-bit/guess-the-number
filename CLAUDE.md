# Working rules for Claude

## Rule 1: Always ask before developing (mandatory)

Before writing or changing any app code (a new feature, a design change, a fix, a refactor,
even a "small" one), STOP and ask the user which of these they want:

1. **Update the draft only** - write the change into `docs/SPEC.md` and do not touch the code.
2. **Demo first** - build a throwaway example (mockup or screenshot) outside the real code,
   so the user can see it and decide before real development.
3. **Develop** - change the real code.

Do not write or edit app code until the user has picked one. Approval for one change
does not carry over to the next change.

Answering questions, reading code and running tests do not need this question.

---

### כלל 1 (בעברית): תמיד לשאול לפני פיתוח (חובה)

לפני שכותבים או משנים קוד באפליקציה, כולל פיצ'ר, עיצוב, תיקון באג או שינוי "קטן",
עוצרים ושואלים את המשתמש מה הוא רוצה:

1. **רק לעדכן את מסמך הטיוטה** (`docs/SPEC.md`), בלי לגעת בקוד.
2. **לייצר דמו לדוגמה קודם**, מחוץ לקוד האמיתי, כדי לראות ולהחליט.
3. **לפתח בפועל.**

לא נוגעים בקוד לפני שהמשתמש בחר. אישור לשינוי אחד לא חל על השינוי הבא.
