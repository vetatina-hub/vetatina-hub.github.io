/* Консультанты. Ссылка: index.html?p=algazy
   Обязательно по правилам Coral (п. 4.6.1): имя, фамилия, телефон, e-mail, соцсети, город.
   ref — реферальная ссылка из личного кабинета. productLink — шаблон ссылки на продукт, {url} = адрес продукта (если в кабинете есть такой формат).
   langs — на каком языке консультант даёт информацию (для текста условий регистрации). */
window.DEFAULT_PARTNER = 'algazy';
window.PARTNERS = {
  algazy: {
    name: 'Алгазы',
    surname: 'Татин',
    phone: '+7 778 292 55 18',
    email: '',
    city: '',
    photo: 'p/algazy.webp',
    about: '',
    bio: [],            // абзацы «Обо мне»
    achievements: [],   // {ic:'🏆', t:'Статус Директор', d:'2024', img:'p/....jpg'}
    reviews: [],        // {name:'Айгуль, Астана', text:'...', p:'продукт', img:'p/....jpg'} — только с согласия
    videos: [],         // {t:'Название', url:'https://youtu.be/...', kind:'product'|'achieve', src:'Источник: Coral Club'}
    events: [],         // {d:'20.12', t:'Форум ...', place:'Алматы', text:'...'} — кнопка «✋ Я пойду»
    joinMode: 'both',   // 'both' — консультация + реф. ссылка; 'contact' — только заявка, регистрирует сам консультант
    support: 'https://wa.me/77781436982',        // ссылка на поддержку сервиса (WhatsApp), пусто — не показывать
    socials: [],
    ref: '',
    productLink: '',
    langs: 'русском языке'
  },
  rizagul: {
    name: 'Ризагуль',
    surname: 'Субекова',
    phone: '+7 707 836 17 70',
    email: '',
    city: '',
    photo: 'p/rizagul.webp',
    about: '',
    bio: [],
    achievements: [],
    reviews: [],
    videos: [],
    events: [],
    joinMode: 'both',
    support: 'https://wa.me/77781436982',
    socials: [],
    ref: '',
    productLink: '',
    langs: 'русском языке'
  }
};
