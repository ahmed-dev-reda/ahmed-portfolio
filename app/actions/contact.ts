"use server";

export type ContactState = {
  success: boolean;
  message: string | null;
};

const W3FORMS_URL = "https://api.web3forms.com/submit";

export async function sendContactMessage(
  prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey) {
    return {
      success: false,
      message:
        "نموذج التواصل غير مفعّل حاليًا. أضف WEB3FORMS_ACCESS_KEY إلى .env.local.",
    };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return {
      success: false,
      message: "يرجى ملء جميع الحقول المطلوبة.",
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      success: false,
      message: "يرجى إدخال بريد إلكتروني صحيح.",
    };
  }

  if (formData.get("botcheck")) {
    return {
      success: false,
      message: "تعذر إرسال الرسالة، حاول مرة أخرى.",
    };
  }

  const payload: Record<string, string | boolean> = {
    access_key: accessKey,
    name,
    email,
    subject: `رسالة جديدة من ${name} — Portfolio`,
    message: `${message}\n\n— أُرسلت من نموذج التواصل في الموقع بواسطة ${name} (${email})`,
    from_name: "Ahmed Reda Portfolio",
    replyto: email,
  };

  try {
    const res = await fetch(W3FORMS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const json = (await res.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (res.ok && json?.success) {
      return { success: true, message: null };
    }

    return {
      success: false,
      message: json?.message ?? "تعذر إرسال الرسالة، حاول مرة أخرى لاحقًا.",
    };
  } catch {
    return {
      success: false,
      message: "حدث خطأ غير متوقع، حاول مرة أخرى لاحقًا.",
    };
  }
}
