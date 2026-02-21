import Image from "next/image";
import Link from "next/link";
import Header from "./components/Header";
import { Bebas_Neue } from "next/font/google";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"], // обязательно указываем weight, иначе шрифт не загрузится
});

export default function Home() {
  return (
    <div className="max-w-[1440px] mx-auto">
      <main className="bg-[#F5F2E9]">
        <Header/>
        <section className="w-full px-[3%] bg-[#F5F2E9] py-20">
          <div className="mx-auto px-4 flex flex-col items-center">
            {/* Заголовок */}
            <h2 className="text-4xl font-bebas md:text-5xl font-semibold text-center mb-12">
              Профессия как бизнес-план
            </h2>

            {/* Два столбца */}
            <div className="w-full px-[6%] grid md:grid-cols-2 gap-10 mb-16">
              {/* Левый блок */}
              <p className="text-2xl uppercase md:text-[14.53px] leading-snug font-bold">
                Workbook, который помогает<br />
                выбрать путь, а не случайную работу
              </p>

              {/* Правый блок — кнопки */}
              <div className="flex flex-wrap gap-3 text-xs uppercase ">
                <button className="h-[27.5px] text-[10px] px-2 border uppercase border-black rounded-xl hover:bg-black hover:text-white transition">
                  узнать себя
                </button>
                <button className="h-[27.5px] text-[10px] px-2 border uppercase border-black rounded-xl hover:bg-black hover:text-white transition">
                  понять профессию
                </button>
                <button className="h-[27.5px] text-[10px] px-2 border uppercase border-black rounded-xl hover:bg-black hover:text-white transition">
                  построить стратегию
                </button>
                <button className="h-[27.5px] text-[10px] px-2 border uppercase border-black rounded-xl hover:bg-black hover:text-white transition">
                  стать профи
                </button>
              </div>
            </div>

            {/* Картинка */}
            <img
              src="/book.png"
              alt="Workbook"
              className="hidden lg:block w-full rounded-xl"
            />
            <img
              src="/book_mobile.png"
              alt="Workbook"
              className="lg:hidden w-full rounded-xl"
            />
          </div>
        </section>
        <section className="flex flex-col lg:flex-row border-t border-b lg:max-h-[752px] overflow-hidden relative">
          <div className="lg:w-[40%] p-[30px] lg:border-r z-3">
            <Image
              src="/left-book.png"
              alt="Workbook"
              width={522}      // можно изменить под реальный размер
              height={712}      // можно изменить под реальный размер
              className="rounded-xl w-full h-full"
              priority          // чтобы грузилась быстрее
            />
          </div>
          <div className="lg:w-[60%]">
            <div className="w-full flex justify-around">
              <div className="lg:w-[82%]">
                <h2 className={`pl-[7%] text-[48px] lg:text-[64px] uppercase leading-[1.1] ${bebas.className}`}>О чем этот <br /> Workbook</h2>
                <p className="pl-[7%] lg:w-[55%]">Это практичное руководство, которое помогает принять карьерное решение уверенно и без сомнений. Вы получите чёткую картину: куда вам стоит двигаться, какие направления открывают больше возможностей, а какие не стоят ваших сил и времени.</p>
                <p className="pl-[7%] lg:w-[55%] pb-[6%] pt-[5px]">В итоге вы либо найдёте свой путь, либо осознанно исключите лишние варианты — оба результата экономят годы проб и ошибок.</p>
              </div>
              <div className="w-[18%] p-[1%]">
                <Image
                  src="/dots.png"
                  alt="Workbook"
                  width={146}      // можно изменить под реальный размер
                  height={323}      // можно изменить под реальный размер
                  className="rounded-xl w-full h-full"
                  priority          // чтобы грузилась быстрее
                />
              </div>
            </div>
            <div className="flex border-t">
              <div className="w-[85%]">
                <h2 className={`text-[48px] lg:text-[64px] uppercase ${bebas.className} w-[100%] pt-[3%] pl-[7%]`}>Как работает?</h2>
                <div className="flex flex-col lg:flex-row justify-between">
                  <div className="pl-[7%] mb-[20px] lg:mb-[0%]">
                    <h3 className="font-bold uppercase mb-[2%]">1. Читаешь и разбираешься</h3>
                    <p className="w-[80%] text-[12px]">Короткие объяснения и примеры помогают понять: интересы,  ценности, сильные стороны</p>
                  </div>
                  <div className="pl-[7%] lg:pl-[0%] mb-[20px] lg:mb-[0%]">
                    <h3 className="font-bold uppercase mb-[2%]">2. Отвечаешь на вопросы</h3>
                    <p className="w-[80%] text-[12px]">Простые, но глубокие упражнения превращают разрозненные мысли в ясность и конкретику</p>
                  </div>
                  <div className="pl-[7%] lg:pl-[0%] mb-[20px] lg:mb-[0%]">
                    <h3 className="font-bold uppercase mb-[2%]">3. Результат — ваш готовый бизнес-план профессии</h3>
                    <p className="w-[80%] text-[12px]">Собираете всё вместе и создаёте продуманный маршрут развития: от первого шага до долгосрочных целей</p>
                  </div>
                </div>
              </div>
              <div className="w-15% p-[1%] absolute lg:static lg:block right-0 top-48 z-2">
                <Image
                  src="/dots.png"
                  alt="Workbook"
                  width={146}      // можно изменить под реальный размер
                  height={323}      // можно изменить под реальный размер
                  className="rounded-xl max-h-[323px]"
                  priority          // чтобы грузилась быстрее
                />
              </div>
            </div>
          </div>
        </section>
        <section className="py-[2%] border-b">
          <div className="w-full rounded-[30px] bg-black flex flex-col items-center justify-center relative">
            <div className="">
                <Image
                  src="/cinema.png"
                  alt="Workbook"
                  width={1100}      // можно изменить под реальный размер
                  height={520}      // можно изменить под реальный размер
                  className="rounded-xl w-[877px] lg:w-[1100px] h-[415px] lg:h-[520px]"
                  priority          // чтобы грузилась быстрее
                />
            </div>
            <div className="text-white">
              <h2 className="absolute top-[17%] left-[20%] text-[17px] lg:text-[14px] lg:text-[28px] uppercase font-bold text-black w-[72%]">Эта книга  сэкономит вам <br /> более 50 000 руб.*</h2>
              <p className="absolute top-[30%] lg:top-[33%] left-[20%] lg:left-[23%] w-[63%] lg:w-[30%] text-black text-[12px]">которые обычно уходят на курсы, консультации и попытки «найти себя» вслепую. С книгой вы сами создадите основу, на которую другие тратят месяцы и большие деньги</p>
              <button className="absolute top-[53%] lg:top-[49%] right-[33%] lg:right-[23%] bg-black px-[29px] py-[10px] rounded-[15px] uppercase">Купить</button>
            </div>
            <div className="text-white flex flex-col lg:flex-row justify-between lg:h-[100px] gap-4 pt-[2%]">
              <div className="w-[77%] lg:w-[25%] text-[14px] ml-[7%] pt-[7px]">
                *По данным за 2025 год средняя стоимость онлайн-курса составляет 52 000 руб.
              </div>
              <div className="flex">
                <div className="text-[40px] mr-[6%] pl-[8%] lg:pl-[0%]">
                  &gt;70%
                </div>
                <div className="text-[14px] pt-[2%] pr-[15%] lg:pr-[0%]">
                  пользователей не завершают свое обучение
                </div>
              </div>
              <div className="flex">
                <div className="text-[40px] mr-[6%] pl-[10%] lg:pl-[0%]">
                  1/3
                </div>
                <div className="text-[14px] pt-[2%] pr-[8%] lg:pr-[15%] ml-[10%] lg:ml-[0%]">
                  людей работает не по специальности
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="">
          <div className="flex flex-col lg:flex-row pt-[5%] pb-[5%] mx-[10%]">
            <div className="flex flex-col lg:flex-row w-[100%] lg:w-[63%]">
              <div>
                <h2 className="text-[30px] lg:text-[53px] uppercase">Содержание</h2>
                <p className="w-full lg:w-[56%] ">
                  Это руководство по принятию карьерного решения на основе фактов. Система из трех этапов поможет вам объективно сопоставить ваши предпочтения.
                </p>
              </div>              
            </div>
            <div className="order-first lg:order-none pr-[10%]">
              <Image
                  src="/contains.png"
                  alt="Workbook"
                  width={630}      // можно изменить под реальный размер
                  height={198}      // можно изменить под реальный размер
                  className="rounded-xl w-full h-full"
                  priority          // чтобы грузилась быстрее
                />
            </div>
          </div>
          <div className="overflow-x-scroll gap-5">
            <div className="mt-[10px] relative">
              <Image
                    src="/arrow.png"
                    alt="Workbook"
                    width={1270}      // можно изменить под реальный размер
                    height={91}      // можно изменить под реальный размер
                    className="rounded-xl w-[921px] md:w-[670px] max-w-none md:w-full xl:w-[83%] md:block md:ml-[0%] ml-[-19%]"
                    priority          // чтобы грузилась быстрее
                  />
            </div>
            <div className="flex md:flex-row gap-2 md:ap-8 pl-[3%] md:px-[2%] xl:px-[10%]">
              <div className="flex-1 min-w-[279px] md:min-w-[217px]">
                <div>
                  <span className="block font-semibold text-[16px] uppercase mb-2 mt-[6%]">Я — человек</span>
                  <p className="mb-4 text-gray-700">Изучаем "компанию" под названием "Я"</p>
                  <ul className="list-disc list-outside ml-6 space-y-2 text-gray-800">
                    <li>Ваш характер и ценности — это корпоративная культура</li>
                    <li>Сильные стороны — ваши активы</li>
                    <li>Энергия — топливная система</li>
                  </ul>
                </div>
                <div className="flex justify-center items-center">
                  <Image
                    src="/vector1.png"
                    alt="arrow"
                    width={3}      // можно изменить под реальный размер
                    height={299}      // можно изменить под реальный размер
                    className="rounded-xl w-[3px] h-[153px] xl:h-[300px]"
                    priority          // чтобы грузилась быстрее
                  />
                </div>
                <div className="ml-[2%] mt-[7%]">
                  <span className="text-[40px] mt-[6%] leading-[0.7]">
                    Паспорт личности
                  </span>
                  <p className="mt-[7%]">
                    <span className="font-bold">Ваш личный конструктор <br /></span>
                    Готовый набор ваших правил, активов и источников энергии для быстрого и точного отсева неподходящих профессий
                  </p>
                </div>
              </div>

              <div className="flex-1 min-w-[279px] md:min-w-[222px] ">
                <div>
                  <span className="block font-semibold mb-2 mt-[6%] uppercase">Профессия – стратегический выбор</span>
                  <p className="mb-4 text-gray-700">Анализируем направление как стратегический проект"</p>
                  <ul className="list-disc list-outside ml-6 space-y-2 text-gray-800">
                    <li>Карта интересов и SWOT-анализ</li>
                    <li>Финансовая модель: доходы и расходы</li>
                    <li>Выход на рынок: резюме и собеседования</li>
                  </ul>
                </div>
                <div className="flex justify-center items-center">
                  <Image
                    src="/vector2.png"
                    alt="arrow"
                    width={3}      // можно изменить под реальный размер
                    height={299}      // можно изменить под реальный размер
                    className="rounded-xl w-[3px] h-[153px] xl:h-[300px]"
                    priority          // чтобы грузилась быстрее
                  />
                </div>
                <div className="ml-[2%] mt-[7%]">
                  <span className="text-[40px] leading-[0.7]">
                    Карта профессиии
                  </span>
                  <p className="mt-[7%]">
                    <span className="font-bold">Ваша дорожная карта в профессии <br /></span>
                    Готовый маршрут от анализа направления до первых шагов на рынке труда
                  </p>
                </div>
              </div>

              <div className="flex-1 min-w-[279px] md:min-w-[222px]">
                <div>
                  <span className="block font-semibold mb-2 uppercase">Я – специалист, и я нахожусь в среде</span>
                  <p className="mb-4 text-gray-700">Запускаем ваш проект в мир</p>
                  <ul className="list-disc list-outside ml-6 space-y-2 text-gray-800">
                    <li>Ваш рынок: клиенты и работодатели</li>
                    <li>Конкуренты и вдохновители</li>
                    <li>Личный бренд и продвижение</li>
                  </ul>
                </div>
                <div className="flex justify-center items-center">
                  <Image
                    src="/vector3.png"
                    alt="arrow"
                    width={3}      // можно изменить под реальный размер
                    height={299}      // можно изменить под реальный размер
                    className="rounded-xl w-[3px] h-[153px] xl:h-[300px]"
                    priority          // чтобы грузилась быстрее
                  />
                </div>
                <div className="ml-[2%] mt-[7%]">
                  <span className="text-[40px] leading-[0.7]">
                    Стратегия профессии 
                  </span>
                  <p className="mt-[7%]">
                    <span className="font-bold">Ваш план захвата рынка <br /></span>
                    Готовая стратегия позиционирования, которая определяет вашу аудиторию, конкурентов и каналы продвижения
                  </p>
                </div>
              </div>
            </div>
            <div>
              <div>

              </div>
              <div>
                
              </div>
            </div>
          </div>
          
        </section>
      </main>
    </div>
  );
}
