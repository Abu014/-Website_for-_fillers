import React, { useRef, useState } from "react";
import "./Main.css";
import { useSelector } from "react-redux";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, Parallax } from "swiper/modules";
import { FaInstagram, FaWhatsapp, FaTelegram } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import "swiper/css/effect-creative";

import { EffectCreative, FreeMode, Thumbs } from "swiper/modules";
import { Link, useNavigate } from "react-router-dom";

export default function Main() {
  const slidesData = useSelector((state) => state.slidesData);
  const slides = useSelector((state) => state.slides);
  const sales = useSelector((state) => state.sales);
  const swiperRef = useRef(null);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const navigate = useNavigate();

  const handlePrev = () => swiperRef.current?.slidePrev();
  const handleNext = () => swiperRef.current?.slideNext();

  return (
    <main>
      <div className="intro">
        <Swiper
          effect={"creative"}
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          creativeEffect={{
            prev: {
              shadow: true,
              translate: [0, 0, -400],
            },
            next: {
              translate: ["100%", 0, 0],
            },
          }}
          modules={[EffectCreative, Autoplay, Pagination, Navigation]}
          className="swiper_intro"
        >
          {slidesData.map((slide) => (
            <SwiperSlide
              key={slide.id}
              style={{ backgroundImage: `url(${slide.imageUrl})` }}
              className="swiper-slide-intro"
            >
              <div className="slide-content">
                <h2 className="slide-content-title">{slide.title}</h2>
                <p className="slide-content-desc">{slide.description}</p>
                <button
                  className="slide-content-btn"
                  onClick={() => navigate("/catalog")}
                >
                  {slide.buttonText}
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="new-collection">
        <div className="slider-container">
          <a href="/" className="slider-container-title">
            Новинки
          </a>

          <div className="slider-controls">
            <button onClick={handlePrev}>⟵</button>
            <button onClick={handleNext}>⟶</button>
          </div>

          <Swiper
            modules={[Navigation, EffectCreative]}
            slidesPerView={4}
            slidesPerGroup={4}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            className="swiper-nc"
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.id} className="swiperSlide-nc">
                <div className="slide-nc">
                  <div className="nc-img">
                    <img src={slide.img} alt={slide.title} />
                  </div>
                  <a href="/catalog" className="slide-nc-content">
                    <p className="slide-nc-title">{slide.title}</p>
                    <p className="slide-nc-desc">{slide.description}</p>
                  </a>
                </div>
              </SwiperSlide>
            ))}
            <SwiperSlide>
              <div className="ns-all">
                <Link to="/catalog">Смотреть все ⟶</Link>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
      <div id="sales-slider-container">
        <h2 to="/" className="sales-title">
          Акции
        </h2>

        <Swiper
          freeMode={true}
          style={{
            "--swiper-navigation-color": "#fff",
            "--swiper-pagination-color": "#fff",
          }}
          spaceBetween={10}
          navigation={true}
          thumbs={{ swiper: thumbsSwiper }}
          modules={[FreeMode, Navigation, Thumbs]}
          className="main-slider"
        >
          {sales.map((sales) => (
            <SwiperSlide
              key={sales.id}
              style={{ backgroundImage: `url(${sales.img})` }}
            >
              <div className="slide-content">
                <h2 className="slide-content-title ">{sales.title}</h2>
                <p className="slide-content-desc ">{sales.description}</p>
                <button
                  className="slide-content-btn "
                  onClick={() => navigate("/sale")}
                >
                  Подробнее
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <Swiper
          onSwiper={setThumbsSwiper}
          spaceBetween={10}
          slidesPerView={4}
          freeMode={true}
          watchSlidesProgress={true}
          modules={[FreeMode, Navigation, Thumbs]}
          className="thumb-slider"
        >
          {sales.map((sales) => (
            <SwiperSlide key={sales.id} className="thumb-slide-bot">
              <img src={sales.img} alt={sales.img} className="sales-img" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div id="about">
        <h3 className="about-title">О нас</h3>
        <div className="about-desc">
          <p>
            Добро пожаловать в наш интернет-магазин корейских филлеров в городе
            Павлодар! Мы специализируемся на продаже высококачественных
            дермальных филлеров от ведущих корейских производителей. Наша цель —
            предоставить профессионалам в сфере косметологии и эстетической
            медицины доступ к безопасной, сертифицированной и эффективной
            продукции для проведения инъекционных процедур. Мы тщательно
            отбираем продукцию, сотрудничая напрямую с проверенными поставщиками
            из Южной Кореи. Все филлеры, представленные на нашем сайте, имеют
            соответствующие сертификаты качества и соответствуют международным
            стандартам безопасности.
          </p>
          <p>Почемувыбирают нас:</p>
          <ul>
            <ol>Широкий ассортимент филлеров различного типа и назначения</ol>
            <ol>Официальная продукция от проверенных брендов</ol>
            <ol>Доставка по всему Казахстану</ol>
            <ol>
              Удобная система заказа и индивидуальный подход к каждому клиенту
            </ol>
            <ol>
              Постоянные акции и специальные предложения для постоянных
              покупателей
            </ol>
          </ul>
          <p>
            Наша команда находится в Павлодаре и всегда готова
            проконсультировать вас по выбору продукции, способам применения и
            условиям доставки. С нами вы получаете не просто товар — вы
            получаете качество, надежность и уверенность в результате.
          </p>
        </div>

        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="instagram-link"
        >
          <FaInstagram size={30} />
          <span>Follow us on Instagram</span>
        </a>
      </div>
      <div id="delivery">
        <h2 className="delivery-title">Доставка</h2>
        <Swiper
          style={{
            "--swiper-navigation-color": "#fff",
            "--swiper-pagination-color": "#fff",
          }}
          speed={600}
          parallax={true}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[Parallax, Pagination, Navigation]}
          className="delivery-swiper"
        >
          <div
            slot="container-start"
            className="parallax-bg"
            style={{
              "background-image":
                "url(https://i.pinimg.com/736x/de/37/57/de3757fcb63f6e201dde0cdafe0e74c9.jpg)",
            }}
            data-swiper-parallax="-23%"
          ></div>
          <SwiperSlide className="delivery-slide">
            <div className="title" data-swiper-parallax="-300">
              Быстрая отправка заказов
            </div>
            <div className="subtitle" data-swiper-parallax="-200">
              Собираем и отправляем за 1–2 дня
            </div>
            <div className="text" data-swiper-parallax="-100">
              <p>
                Мы оперативно обрабатываем все заказы. В течение 1–2 рабочих
                дней после подтверждения ваш заказ будет собран и передан в
                службу доставки. Мы знаем, как важно получить продукцию вовремя
                — особенно в сфере косметологии.
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide className="delivery-slide">
            <div className="title" data-swiper-parallax="-300">
              Доставка по Казахстану
            </div>
            <div className="subtitle" data-swiper-parallax="-200">
              В любой город — надёжно и удобно
            </div>
            <div className="text" data-swiper-parallax="-100">
              <p>
                Мы доставляем филлеры по всему Казахстану с помощью проверенных
                транспортных компаний: Казпочта, СДЭК, Boxberry и других. Вы
                можете выбрать наиболее удобный способ доставки, а наши
                менеджеры помогут рассчитать сроки и стоимость.
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide className="delivery-slide">
            <div className="title" data-swiper-parallax="-300">
              Павлодар — быстро и просто
            </div>
            <div className="subtitle" data-swiper-parallax="-200">
              Курьер или самовывоз
            </div>
            <div className="text" data-swiper-parallax="-100">
              <p>
                Для клиентов из Павлодара доступна доставка курьером по городу,
                а также самовывоз по предварительной договорённости. Мы делаем
                всё, чтобы вы получили ваш заказ максимально удобно и в
                кратчайшие сроки.
              </p>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
      <div className="footer">
        <Link className="logo-foot" to="/">
          PerfectContour
        </Link>
        <div className="footer-content">
          <a>
            <a className="phone">87007707007 круглосуточный телефон</a>
          </a>
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-link"
          >
            <FaWhatsapp size={30} />
            <span>WhatsApp</span>
          </a>
          <a
            href="https://t.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="telegram-link"
          >
            <FaTelegram size={30} />
            <span>Telegram</span>
          </a>
        </div>
        <div className="footer-links-abnout">
          <h2>О нас</h2>
          <a href="/">политика обработки персональных данных</a>
          <a href="/">документы сайта</a>
          <a href="/">наши магазины</a>
        </div>
        <div className="footer-links-abnout">
          <h2>Клиентам</h2>
          <a href="/">вопросы — ответы</a>
          <a href="/">заказы и доставка</a>
          <a href="/">возврат товара</a>
        </div>
      </div>
    </main>
  );
}
