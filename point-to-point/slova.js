// все слова урока на пяти языках
// ВНИМАНИЕ: арабский, хинди и тагальский ПЕРЕД ПОКАЗОМ КЛИЕНТУ ПРОВЕРИТЬ НОСИТЕЛЕМ. После проверки поставить false.
export const NADO_PROVERIT = { ar: true, hi: true, tl: true };
export const LANG = [['en', 'English'], ['ru', 'Русский'], ['ar', 'العربية'], ['hi', 'हिन्दी'], ['tl', 'Tagalog']];
export const UI = {
  en: { hello: 'Hello', q: 'What do you do?', again: 'Try again', next: 'Next situation', ok: 'Right', no: 'See what happens', day: 'First day' },
  ru: { hello: 'Привет', q: 'Как вы поступите?', again: 'Попробовать ещё раз', next: 'Следующая ситуация', ok: 'Верно', no: 'Вот что вышло', day: 'Первый день' },
  ar: { hello: 'مرحبا', q: 'ماذا تفعل؟', again: 'حاول مرة أخرى', next: 'الموقف التالي', ok: 'صحيح', no: 'هذا ما يحدث', day: 'اليوم الأول' },
  hi: { hello: 'नमस्ते', q: 'आप क्या करेंगे?', again: 'फिर से कोशिश करें', next: 'अगली स्थिति', ok: 'सही', no: 'देखिए क्या होता है', day: 'पहला दिन' },
  tl: { hello: 'Kumusta', q: 'Ano ang gagawin mo?', again: 'Subukan ulit', next: 'Susunod na sitwasyon', ok: 'Tama', no: 'Ito ang mangyayari', day: 'Unang araw' }
};
// в каждом уроке: слово за предметом, ситуация, три решения; good это номер верного
export const UROK = {
  restaurant: { good: 1, en: { w: 'Nuts?', s: 'A guest says: “I have a nut allergy. Can I have this cake?”',
      a: ['“Yes, I can’t see any nuts.”', 'Stop and check with the kitchen.', '“I’ll take the nuts off the top.”'],
      r: ['The nuts were inside. The guest had to leave for a doctor.', 'The kitchen checks the recipe. You tell the guest exactly what is inside.', 'Traces stay in the cake. For this guest it is still dangerous.'] },
    ru: { w: 'Орехи?', s: 'Гость говорит: «У меня аллергия на орехи. Мне можно этот торт?»',
      a: ['«Да, орехов не видно».', 'Остановиться и уточнить на кухне.', '«Я сниму орехи сверху».'],
      r: ['Орехи были внутри. Гостю пришлось ехать к врачу.', 'Кухня сверяет рецепт. Вы точно говорите гостю, что внутри.', 'Следы остаются в торте. Для этого гостя он всё ещё опасен.'] },
    ar: { w: 'مكسرات؟', s: 'يقول الضيف: «لدي حساسية من المكسرات. هل يمكنني تناول هذه الكعكة؟»',
      a: ['«نعم، لا أرى أي مكسرات.»', 'أتوقف وأتأكد من المطبخ.', '«سأزيل المكسرات من الأعلى.»'],
      r: ['كانت المكسرات في الداخل. اضطر الضيف إلى الذهاب إلى الطبيب.', 'يراجع المطبخ الوصفة، وتخبر الضيف بالمكونات بدقة.', 'تبقى آثار المكسرات في الكعكة، وهي لا تزال خطرة على هذا الضيف.'] },
    hi: { w: 'मेवे?', s: 'मेहमान कहते हैं: “मुझे मेवों से एलर्जी है। क्या मैं यह केक खा सकता हूँ?”',
      a: ['“हाँ, मुझे इसमें मेवे नहीं दिख रहे।”', 'रुककर रसोई से पूछूँगा।', '“मैं ऊपर से मेवे हटा दूँगा।”'],
      r: ['मेवे अंदर थे। मेहमान को डॉक्टर के पास जाना पड़ा।', 'रसोई रेसिपी जाँचती है। आप मेहमान को ठीक-ठीक बताते हैं कि अंदर क्या है।', 'केक में मेवों के कण रह जाते हैं। इस मेहमान के लिए यह अब भी खतरनाक है।'] },
    tl: { w: 'May nuts?', s: 'Sabi ng bisita: “May allergy ako sa nuts. Puwede ba sa akin ang cake na ito?”',
      a: ['“Opo, wala naman akong nakikitang nuts.”', 'Huminto muna at magtanong sa kusina.', '“Aalisin ko po ang nuts sa ibabaw.”'],
      r: ['Nasa loob ang nuts. Kinailangang magpunta sa doktor ang bisita.', 'Tinitingnan ng kusina ang recipe. Sinasabi mo sa bisita kung ano talaga ang laman.', 'May naiiwang bakas ng nuts sa cake. Delikado pa rin ito sa bisita.'] } },
  salon: { good: 2, en: { w: 'Colour', s: 'The dye is mixed. The client says: “Last year my skin reacted to hair dye.”',
      a: ['Start, but use less dye.', 'Start and ask her to tell you if it burns.', 'Do not start. Call the senior specialist.'],
      r: ['Less dye is still dye. The skin reacted again.', 'When it burns, it is already late.', 'The senior specialist follows your salon’s safety rules. The client sees she is in good hands.'] },
    ru: { w: 'Цвет', s: 'Краска уже разведена. Клиентка говорит: «В прошлом году у меня была реакция на краску».',
      a: ['Начать, но взять меньше краски.', 'Начать и попросить сказать, если будет жечь.', 'Не начинать. Позвать старшего мастера.'],
      r: ['Меньше краски это всё равно краска. Кожа снова отреагировала.', 'Когда жжёт, уже поздно.', 'Старший мастер действует по правилам безопасности салона. Клиентка видит, что о ней заботятся.'] },
    ar: { w: 'صبغة', s: 'الصبغة جاهزة. تقول العميلة: «في العام الماضي تحسست بشرتي من صبغة الشعر.»',
      a: ['أبدأ، لكن بكمية أقل من الصبغة.', 'أبدأ وأطلب منها أن تخبرني إذا شعرت بحرقة.', 'لا أبدأ. أستدعي الأخصائية المسؤولة.'],
      r: ['الكمية الأقل تبقى صبغة. تحسست البشرة مرة أخرى.', 'عندما تشعر بالحرقة يكون الأوان قد فات.', 'تتبع الأخصائية المسؤولة قواعد السلامة في الصالون، وتشعر العميلة أنها في أيدٍ أمينة.'] },
    hi: { w: 'रंग', s: 'हेयर डाई तैयार है। ग्राहक कहती हैं: “पिछले साल हेयर डाई से मेरी त्वचा पर रिएक्शन हुआ था।”',
      a: ['शुरू करूँगी, पर डाई कम लगाऊँगी।', 'शुरू करूँगी और कहूँगी कि जलन हो तो बताएँ।', 'शुरू नहीं करूँगी। सीनियर स्पेशलिस्ट को बुलाऊँगी।'],
      r: ['कम डाई भी डाई ही है। त्वचा पर फिर रिएक्शन हुआ।', 'जब जलन होती है, तब तक देर हो चुकी होती है।', 'सीनियर स्पेशलिस्ट सैलून के सुरक्षा नियमों के अनुसार काम करती हैं। ग्राहक को भरोसा होता है।'] },
    tl: { w: 'Kulay', s: 'Handa na ang hair dye. Sabi ng kliyente: “Nag-react ang balat ko sa hair dye noong nakaraang taon.”',
      a: ['Magsimula, pero bawasan ang dye.', 'Magsimula at sabihan siyang magsabi kung humapdi.', 'Huwag magsimula. Tawagin ang senior specialist.'],
      r: ['Dye pa rin kahit kaunti. Nag-react ulit ang balat.', 'Kapag humapdi na, huli na.', 'Sinusunod ng senior specialist ang safety rules ng salon. Panatag ang kliyente.'] } },
  hotel: { good: 1, en: { w: 'Check-in', s: 'The guest has just landed. The room is not ready. He says: “I booked this a month ago!”',
      a: ['“Check-in is at 3 p.m. Please wait.”', 'Apologise, give an exact time, take the luggage.', '“It’s housekeeping’s fault.”'],
      r: ['The rule is correct, but the guest feels unwelcome. That is what he writes in the review.', 'He knows when the room will be ready and has somewhere to rest. The anger goes down.', 'The guest does not care whose fault it is. Now he trusts nobody here.'] },
    ru: { w: 'Заезд', s: 'Гость только что прилетел. Номер не готов. Он говорит: «Я забронировал месяц назад!»',
      a: ['«Заселение в 15:00. Подождите».', 'Извиниться, назвать точное время, взять багаж.', '«Это горничные виноваты».'],
      r: ['Правило верное, но гость чувствует, что ему не рады. Так он и напишет в отзыве.', 'Он знает, когда будет номер, и ему есть где отдохнуть. Злость уходит.', 'Гостю всё равно, кто виноват. Теперь он не верит здесь никому.'] },
    ar: { w: 'الوصول', s: 'وصل الضيف للتو من المطار والغرفة غير جاهزة. يقول: «لقد حجزت قبل شهر!»',
      a: ['«تسجيل الوصول الساعة الثالثة. انتظر من فضلك.»', 'أعتذر، وأحدد وقتًا دقيقًا، وآخذ الأمتعة.', '«هذا خطأ قسم التنظيف.»'],
      r: ['القاعدة صحيحة، لكن الضيف يشعر بأنه غير مرحب به، وهذا ما سيكتبه في تقييمه.', 'يعرف متى تجهز الغرفة ولديه مكان للراحة، فيهدأ غضبه.', 'لا يهم الضيف من المخطئ. الآن لم يعد يثق بأحد هنا.'] },
    hi: { w: 'चेक-इन', s: 'मेहमान अभी-अभी हवाई अड्डे से आए हैं। कमरा तैयार नहीं है। वे कहते हैं: “मैंने एक महीने पहले बुकिंग की थी!”',
      a: ['“चेक-इन दोपहर 3 बजे है। कृपया इंतज़ार करें।”', 'माफ़ी माँगूँगा, सही समय बताऊँगा, सामान रखवाऊँगा।', '“यह हाउसकीपिंग की गलती है।”'],
      r: ['नियम सही है, पर मेहमान को अपनापन नहीं लगता। वे रिव्यू में यही लिखेंगे।', 'उन्हें पता है कि कमरा कब मिलेगा और आराम करने की जगह भी है। गुस्सा कम हो जाता है।', 'मेहमान को फ़र्क नहीं पड़ता कि गलती किसकी है। अब उन्हें यहाँ किसी पर भरोसा नहीं।'] },
    tl: { w: 'Check-in', s: 'Kalalapag lang ng bisita. Hindi pa handa ang kuwarto. Sabi niya: “Isang buwan na akong naka-book!”',
      a: ['“3 p.m. po ang check-in. Maghintay po kayo.”', 'Humingi ng paumanhin, magbigay ng eksaktong oras, kunin ang bagahe.', '“Kasalanan po ng housekeeping.”'],
      r: ['Tama ang patakaran, pero pakiramdam ng bisita ay hindi siya welcome. Iyon ang isusulat niya sa review.', 'Alam niya kung kailan handa ang kuwarto at may lugar siyang mapagpapahingahan. Humuhupa ang galit.', 'Walang pakialam ang bisita kung sino ang may kasalanan. Wala na siyang tiwala sa inyo.'] } }
};
