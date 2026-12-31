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
  delivery: { good: 1, en: { w: 'Hello?', s: 'You are at the door with the order. The customer does not pick up the phone.',
      a: ['Leave it at the door and go.', 'Follow the steps: call again, then message support.', 'Press “Delivered” and go.'],
      r: ['The bag is gone. The customer writes a complaint, and the rider has no proof.', 'Support answers. The order is safe, and so is your record.', 'The app says “Delivered”, but the customer has nothing. Now the rider has to explain.'] },
    ru: { w: 'Алло?', s: 'Вы у двери с заказом. Клиент не берёт трубку.',
      a: ['Оставить у двери и уехать.', 'Идти по шагам: позвонить ещё раз, потом написать в поддержку.', 'Нажать «Доставлено» и уехать.'],
      r: ['Пакет пропал. Клиент пишет жалобу, а у курьера нет подтверждения.', 'Поддержка отвечает. Заказ в сохранности, и ваша репутация тоже.', 'В приложении «Доставлено», а у клиента ничего нет. Теперь курьеру придётся объясняться.'] } },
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
