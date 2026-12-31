// слова урока
export const LANG = [['en', 'English'], ['ru', 'Русский']];
export const UI = {
  en: { hello: 'Hello', q: 'What do you do?', again: 'Try again', next: 'Next situation', ok: 'Right', no: 'See what happens', day: 'First day' },
  ru: { hello: 'Привет', q: 'Как вы поступите?', again: 'Попробовать ещё раз', next: 'Следующая ситуация', ok: 'Верно', no: 'Вот что вышло', day: 'Первый день' },
};
// в каждом уроке: слово за предметом, ситуация, три решения; good это номер верного
export const UROK = {
  restaurant: { good: 1, en: { w: 'Nuts?', s: 'A guest says: “I have a nut allergy. Can I have this cake?”',
      a: ['“Yes, I can’t see any nuts.”', 'Stop and check with the kitchen.', '“I’ll take the nuts off the top.”'],
      r: ['The nuts were inside. The guest had to leave for a doctor.', 'The kitchen checks the recipe. You tell the guest exactly what is inside.', 'Traces stay in the cake. For this guest it is still dangerous.'] },
    ru: { w: 'Орехи?', s: 'Гость говорит: «У меня аллергия на орехи. Мне можно этот торт?»',
      a: ['«Да, орехов не видно».', 'Остановиться и уточнить на кухне.', '«Я сниму орехи сверху».'],
      r: ['Орехи были внутри. Гостю пришлось ехать к врачу.', 'Кухня сверяет рецепт. Вы точно говорите гостю, что внутри.', 'Следы остаются в торте. Для этого гостя он всё ещё опасен.'] }, },
  delivery: { good: 1, en: { w: 'Ringing', s: 'You are riding with an order. The phone rings. It is the customer.',
      a: ['Answer with one hand on the bar.', 'Stop in a safe place, then call back.', 'Speed up and explain at the door.'],
      r: ['One hand on the bar, eyes off the road. One second is enough to fall.', 'You stop and you talk. The order arrives, and so do you.', 'Speed does not answer the customer. It only adds a risk.'] },
    ru: { w: 'Звонок', s: 'Вы едете с заказом. Звонит телефон. Это клиент.',
      a: ['Ответить, держа руль одной рукой.', 'Остановиться в безопасном месте и перезвонить.', 'Прибавить скорость и всё объяснить у двери.'],
      r: ['Одна рука на руле, взгляд не на дороге. Чтобы упасть, хватит секунды.', 'Вы остановились и поговорили. Заказ доедет, и вы тоже.', 'Скорость клиенту не ответит. Она только добавит риска.'] } },
  salon: { good: 2, en: { w: 'Colour', s: 'The dye is mixed. The client says: “Last year my skin reacted to hair dye.”',
      a: ['Start, but use less dye.', 'Start and ask her to tell you if it burns.', 'Do not start. Call the senior specialist.'],
      r: ['Less dye is still dye. The skin reacted again.', 'When it burns, it is already late.', 'The senior specialist follows your salon’s safety rules. The client sees she is in good hands.'] },
    ru: { w: 'Цвет', s: 'Краска уже разведена. Клиентка говорит: «В прошлом году у меня была реакция на краску».',
      a: ['Начать, но взять меньше краски.', 'Начать и попросить сказать, если будет жечь.', 'Не начинать. Позвать старшего мастера.'],
      r: ['Меньше краски это всё равно краска. Кожа снова отреагировала.', 'Когда жжёт, уже поздно.', 'Старший мастер действует по правилам безопасности салона. Клиентка видит, что о ней заботятся.'] }, },
  hotel: { good: 1, en: { w: 'Check-in', s: 'The guest has just landed. The room is not ready. He says: “I booked this a month ago!”',
      a: ['“Check-in is at 3 p.m. Please wait.”', 'Apologise, give an exact time, take the luggage.', '“It’s housekeeping’s fault.”'],
      r: ['The rule is correct, but the guest feels unwelcome. That is what he writes in the review.', 'He knows when the room will be ready and has somewhere to rest. The anger goes down.', 'The guest does not care whose fault it is. Now he trusts nobody here.'] },
    ru: { w: 'Заезд', s: 'Гость только что прилетел. Номер не готов. Он говорит: «Я забронировал месяц назад!»',
      a: ['«Заселение в 15:00. Подождите».', 'Извиниться, назвать точное время, взять багаж.', '«Это горничные виноваты».'],
      r: ['Правило верное, но гость чувствует, что ему не рады. Так он и напишет в отзыве.', 'Он знает, когда будет номер, и ему есть где отдохнуть. Злость уходит.', 'Гостю всё равно, кто виноват. Теперь он не верит здесь никому.'] }, }
};
