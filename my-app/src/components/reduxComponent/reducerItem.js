const initialState = {
  products: [
    {
      id: 1,
      img: "https://i.pinimg.com/736x/57/8a/0c/578a0c643ce41eadbb0c753201cfe872.jpg",
      name: "Гиалуроновый филлер для губ",
      description:
        "Этот филлер обеспечивает длительный эффект и подходит для глубокого увлажнения кожи.",
      price: 5000,
      stock: 10,
      category: "Губы",
    },
    {
      id: 2,
      img: "https://i.pinimg.com/736x/9a/34/c8/9a34c8fec6c9cd976384b9de9a93392d.jpg",
      name: "Филлер для носогубных складок",
      description:
        "Этот филлер обеспечивает длительный эффект и подходит для глубокого увлажнения кожи.",
      price: 5500,
      stock: 8,
      category: "Лицо",
    },
    {
      id: 3,
      img: "https://i.pinimg.com/736x/60/1a/fc/601afc9175cb6131497a57e6b1274758.jpg",
      name: "Филлер для коррекции скул",
      description:
        "Этот филлер обеспечивает длительный эффект и подходит для глубокого увлажнения кожи.",
      price: 6000,
      stock: 12,
      category: "Лицо",
    },
    {
      id: 4,
      img: "https://i.pinimg.com/736x/38/f9/c0/38f9c0afc0fe858c45e1b953599dac5a.jpg",
      name: "Филлер для увеличения подбородка",
      description:
        "Этот филлер обеспечивает длительный эффект и подходит для глубокого увлажнения кожи.",
      price: 6500,
      stock: 5,
      category: "Лицо",
    },
    {
      id: 5,
      img: "https://i.pinimg.com/736x/0e/ee/96/0eee9642a6f81404ce4cfa7c4142232e.jpg",
      name: "Филлер для омоложения рук",
      description:
        "Этот филлер обеспечивает длительный эффект и подходит для глубокого увлажнения кожи.",
      price: 7000,
      stock: 7,
      category: "Руки",
    },
    {
      id: 6,
      img: "https://i.pinimg.com/736x/21/6e/61/216e6141640c68088301d6ffd530eb91.jpg",
      name: "Филлер на основе коллагена",
      description:
        "Этот филлер обеспечивает длительный эффект и подходит для глубокого увлажнения кожи.",
      price: 4800,
      stock: 15,
      category: "Антивозрастной",
    },
    {
      id: 7,
      img: "https://i.pinimg.com/736x/bd/3a/6f/bd3a6f7d58c9309576d5c6bf83ed5cbd.jpg",
      name: "Филлер с лифтинг-эффектом",
      description:
        "Этот филлер обеспечивает длительный эффект и подходит для глубокого увлажнения кожи.",
      price: 7200,
      stock: 9,
      category: "Антивозрастной",
    },
    {
      id: 8,
      img: "https://i.pinimg.com/736x/e6/45/82/e64582e29c8089fb98a8620c67703ae6.jpg",
      name: "Филлер для заполнения морщин вокруг глаз",
      description:
        "Этот филлер обеспечивает длительный эффект и подходит для глубокого увлажнения кожи.",
      price: 5800,
      stock: 11,
      category: "Глаза",
    },
    {
      id: 9,
      img: "https://i.pinimg.com/736x/70/62/c1/7062c19b5e23c293a360496ffd3f1f5a.jpg",
      name: "Филлер с пролонгированным действием",
      description:
        "Этот филлер обеспечивает длительный эффект и подходит для глубокого увлажнения кожи.",
      price: 8000,
      stock: 6,
      category: "Антивозрастной",
    },
    {
      id: 10,
      img: "https://i.pinimg.com/736x/bf/57/1c/bf571c23aeed5113b3b5a9ff8fad6f85.jpg",
      name: "Мультикомпонентный филлер с витаминами",

      price: 7500,
      stock: 4,
      category: "Антивозрастной",
    },
  ],
  slides: [
    {
      id: 1,
      title: "Объем и контур губ",
      description: "Создайте естественный эффект пухлых губ.",
      img: "https://i.pinimg.com/736x/6c/f5/3b/6cf53b2062c79229e85ed87a37bf822c.jpg",
    },
    {
      id: 2,
      title: "Скульптурирование лица",
      description: "Добавьте четкости скулам и подбородку.",
      img: "https://i.pinimg.com/736x/16/f0/77/16f077be9e0ef5aba3a539a6531055e7.jpg",
    },
    {
      id: 3,
      title: "Омолаживающие филлеры",
      description: "Разглаживание морщин и лифтинг-эффект.",
      img: "https://i.pinimg.com/736x/a0/d2/54/a0d254d50c22f2ffb4c7b5922cc69b16.jpg",
    },
    {
      id: 4,
      title: "Гиалуроновый филлер для губ",
      description: "Глубокое увлажнение и стойкий объем.",
      img: "https://i.pinimg.com/736x/ec/8a/84/ec8a84fca12b860a0e0e17d19d538be0.jpg",
    },
    {
      id: 5,
      title: "Коррекция асимметрии лица",
      description: "Гармоничные пропорции без хирургии.",
      img: "https://i.pinimg.com/736x/c5/ab/df/c5abdfa47805d8e7c463b9b888b5a0cf.jpg",
    },
    {
      id: 6,
      title: "Филлеры против возрастных изменений",
      description: "Восстановление упругости кожи.",
      img: "https://i.pinimg.com/736x/22/13/63/221363262b133b0bcb10d3bc9393edbf.jpg",
    },
    {
      id: 7,
      title: "Увлажняющие филлеры для губ",
      description: "Гладкость, объем и естественный блеск.",
      img: "https://i.pinimg.com/736x/ad/72/7b/ad727b868503465b53edfa809917912c.jpg",
    },
    {
      id: 8,
      title: "Биоармирование лица",
      description: "Укрепление каркаса кожи и улучшение тонуса.",
      img: "https://i.pinimg.com/736x/3d/0a/fe/3d0afec7ac3dd9479d3526b8998286b6.jpg",
    },
    {
      id: 9,
      title: "Комплексное омоложение",
      description: "Современные решения для красоты и молодости.",
      img: "https://i.pinimg.com/736x/75/05/cc/7505ccda7030096d4b44b39a24e57a1d.jpg",
    },
  ],

  slidesData: [
    {
      id: 1,
      title: "Секрет молодости и красоты без хирургии",
      description:
        "Узнайте всё о филлерах – инновационном методе омоложения и коррекции внешности. Как они работают, какие бывают, в чём их преимущества и риски? Советы специалистов и реальные отзывы!",
      buttonText: "Подробнее",
      imageUrl:
        "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Укажи путь к изображению
    },
    {
      id: 2,
      title: "Волшебство инъекционной косметологии",
      description:
        "Разбираемся, как филлеры помогают скорректировать возрастные изменения, добавить объём и подчеркнуть естественную красоту без долгой реабилитации.",
      buttonText: "Купить сейчас",
      imageUrl:
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNraW5jYXJlfGVufDB8fDB8fHww",
    },
    {
      id: 3,
      title: "Всё, что нужно знать перед процедурой",
      description:
        "Какие бывают виды филлеров, как выбрать безопасный препарат и избежать осложнений? Полный гид по инъекционному омоложению для тех, кто хочет выглядеть свежо и естественно.",
      buttonText: "Узнать больше",
      imageUrl:
        "https://assets.vogue.com/photos/67940e8e97c05a4faa15d7bf/16:9/w_1600,h_900,c_limit/Westman%20Atelier%202.jpeg",
    },
  ],
  sales: [
    {
      id: 1,
      title: "Скидка 10% на первый заказ",
      description: "Закажите корейские филлеры впервые — получите скидку 10%.",
      img: " https://i.pinimg.com/1200x/72/57/7c/72577c0369723a8bbf88e6d7008ae5a4.jpg",
    },
    {
      id: 2,
      title: "Подарок при покупке от 3-х филлеров",
      description:
        "Купите любые 3 филлера — и получите бесплатный подарок в заказ!",
      img: "https://i.pinimg.com/1200x/9a/64/a0/9a64a0ecbee76d9f745f8feeb7449991.jpg",
    },
    {
      id: 3,
      title: "Бесплатная доставка по Казахстану",
      description: "При заказе от 20 000 ₸ — доставка за наш счёт!",
      img: "https://i.pinimg.com/1200x/ae/6c/a6/ae6ca6d4945086dbf3e150e5c4a3a0eb.jpg",
    },
    {
      id: 4,
      title: "Акция «1+1=3»",
      description: "Купи 2 любых филлера — третий получи бесплатно!",
      img: "https://i.pinimg.com/1200x/96/dd/0e/96dd0e75e56039e3308c11104a0b9447.jpg",
    },
    {
      id: 5,
      title: "Специальные условия для косметологов",
      description:
        "Вы косметолог? Получите персональные цены и доступ к закрытым скидкам.",
      img: "https://i.pinimg.com/1200x/82/a5/da/82a5dade34ae137b64bc0bed7feaeaa4.jpg",
    },
  ],
  cart: [],
};
const itemReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TO_CART":
      const existingItem = state.cart.find(
        (item) => item.id === action.payload.id
      );
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, { ...action.payload, quantity: 1 }],
        };
      }
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload), // Удаляем товар по id
      };

    case "CLEAR_CART":
      return {
        ...state,
        cart: [], // Очищаем всю корзину
      };
    case "DECREASE_QUANTITY":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 } // Уменьшаем количество на 1
            : item
        ),
      };
    case "INCREASE_QUANTITY":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 } // Увеличиваем количество на 1
            : item
        ),
      };
    default:
      return state;
  }
};
export default itemReducer;
