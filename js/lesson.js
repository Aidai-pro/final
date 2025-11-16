// ===================================
// ЧАСТЬ 1: ПРОВЕРКА НОМЕРОВ ТЕЛЕФОНА
// ===================================

// ПРОВЕРКА НОМЕРА КЫРГЫЗСТАНА
const phoneInput = document.querySelector('#phone_input');
const phoneButton = document.querySelector('#phone_button');
const phoneSpan = document.querySelector('#phone_result');

// +996 550 64-47-72
const reqExp = /^\+996 [2579]\d{2} \d{2}-\d{2}-\d{2}$/

phoneButton.addEventListener('click', ()=>{
    if (reqExp.test(phoneInput.value)){
        phoneSpan.innerHTML = 'Этот номер существует (Кыргызстан)';
        phoneSpan.style.color = 'green';
    }else {
        phoneSpan.innerHTML = 'Этот номер не существует (Кыргызстан)';
        phoneSpan.style.color = 'red';
    }
})

// ПРОВЕРКА НОМЕРА РОССИИ
const phoneInputRu = document.querySelector('#phone_input_ru');
const phoneButtonRu = document.querySelector('#phone_button_ru');
const phoneSpanRu = document.querySelector('#phone_result_ru');

// +7 922 123-45-67 (Россия)
const reqExpRu = /^\+7 \d{3} \d{3}-\d{2}-\d{2}$/

phoneButtonRu.addEventListener('click', ()=>{
    if (reqExpRu.test(phoneInputRu.value)){
        phoneSpanRu.innerHTML = 'Этот номер существует (Россия)';
        phoneSpanRu.style.color = 'green';
    }else {
        phoneSpanRu.innerHTML = 'Этот номер не существует (Россия)';
        phoneSpanRu.style.color = 'red';
    }
})

// ===================================
// ЧАСТЬ 2: TAB SLIDER
// ===================================

const tabsContentCards = document.querySelectorAll('.tab_content_block');
const tabsItems = document.querySelectorAll('.tab_content_item');
const tabsItemsParents = document.querySelector('.tab_content_items');


const hightTabsContentCards = () =>{
    tabsContentCards.forEach((tabsContentCard)=>{
        tabsContentCard.style.display = 'none'
    })
    tabsItems.forEach((tabItem)=>{
        tabItem.classList.remove('tab_content_item_active')
    })
}

const showTabsContentCards = (indexElement = 0)=>{
    tabsContentCards[indexElement].style.display = 'flex'; // Использовали flex для картинок
    tabsItems[indexElement].classList.add('tab_content_item_active')
}

hightTabsContentCards();
showTabsContentCards();


let curretIndex = 0; // Первая вкладка
let intervalId; //Переменная для хранения интервала

//Ф-ция для автоматического переключения

const startAuthoSlider = ()=>{
    // Очищаем предыдущий интервал, если он есть
    clearInterval(intervalId); 
    intervalId = setInterval(()=>{
        hightTabsContentCards();
        showTabsContentCards(curretIndex);
        curretIndex = (curretIndex +1) % tabsItems.length;
    }, 2000); // 2сек
}
//Запуск автослайдера
startAuthoSlider();

//Обработчик для переключения по клику
tabsItemsParents.onclick = (event) => {
    // Очищаем интервал при клике
    clearInterval(intervalId);
    if (event.target.classList.contains('tab_content_item')){
        tabsItems.forEach((tabItem, tabItemIndex) =>{
            if(event.target === tabItem){
                hightTabsContentCards();
                showTabsContentCards(tabItemIndex);
                curretIndex = (tabItemIndex + 1) % tabsItems.length; // Начинаем сл.слайд после кликнутого
                startAuthoSlider();
            }
        })
    }
}

// ===================================
// ЧАСТЬ 3: КОНВЕРТЕР ВАЛЮТ
// ===================================

// Получаем input элементы
const somInput = document.querySelector('#som');
const usdInput = document.querySelector('#usd');
const eurInput = document.querySelector('#eur');

const converter = (element, target1, target2, currentType) => {
    element.addEventListener('input', async () => {
        try {
            // Файл загружается при каждом вводе, что может быть неэффективно, но сохраняем вашу логику
            const response = await fetch('../data/converter.json');
            if (!response.ok) throw new Error('Не удалось загрузить данные курса');

            const data = await response.json();
            const value = parseFloat(element.value.replace(/,/g, '.')); // Замена запятых на точки
            
            // Очищаем поля, если ввод пуст или не число
            if (!element.value || isNaN(value)) {
                target1.value = '';
                target2.value = '';
                return;
            }

            switch(currentType) {
                case 'som':
                    target1.value = (value / data.usd).toFixed(2); // Som -> USD
                    target2.value = (value / data.eur).toFixed(2); // Som -> EUR
                    break;
                case 'usd':
                    target1.value = (value * data.usd).toFixed(2); // USD -> Som
                    target2.value = ((value * data.usd) / data.eur).toFixed(2); // USD -> EUR (через Som)
                    break;
                case 'eur':
                    target1.value = (value * data.eur).toFixed(2); // EUR -> Som
                    target2.value = ((value * data.eur) / data.usd).toFixed(2); // EUR -> USD (через Som)
                    break;
            }
        } catch (error) {
            console.error('Ошибка в конвертере:', error);
            // Можно добавить отображение ошибки пользователю
        }
    });
};

converter(somInput, usdInput, eurInput, 'som');
converter(usdInput, somInput, eurInput, 'usd');
converter(eurInput, somInput, usdInput, 'eur');

// ===================================
// ЧАСТЬ 4: CARD SWITCHER
// ===================================

const card = document.querySelector('.card');
const btnPrev = document.querySelector('#btn-prev');
const btnNext = document.querySelector('#btn-next');

let count = 1
const totalCards = 200

async function getCardData(cardNumber){
    try{
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${cardNumber}`);
        if(!response.ok){
            throw new Error(`Error fetching data: ${response.status} ${response.statusText}`)
        }
        return await response.json()

    }catch (error){
        console.error('Error fetching data:', error);
        card.innerHTML = `<p style="color:red;">Ошибка загрузки данных.</p>`
        return null; 
    }
}

function updateCard(cardData){
    if (cardData) {
        card.innerHTML = `
        <p>${cardData.title}</p>
        <p style='color: ${cardData.completed ? "green": "yellow"}'>Completed: ${cardData.completed}</p>
        <span>ID: ${cardData.id}</span>
        `
    }
}

// Первоначальная загрузка
getCardData(count).then(updateCard);

// Обработчик кнопки Next
btnNext.addEventListener('click', async () => {
    count = (count % totalCards) + 1; // Увеличиваем, сбрасывая на 1 после 200
    const data = await getCardData(count);
    updateCard(data);
})

// Обработчик кнопки Prev
btnPrev.addEventListener('click', async () => {
    count = (count <= 1) ? totalCards : count - 1; // Уменьшаем, сбрасывая на 200 при 1
    const data = await getCardData(count);
    updateCard(data);
})



//  5: ПОГОДА 


const cityNameInput = document.querySelector('.cityName');
const citySpan = document.querySelector('.city');
const tempSpan = document.querySelector('.temp');

//  РЕАЛЬНЫЙ API КЛЮЧ: 
const API_KEY = '5f49bcc2f4e4b04bce3b04442ae5d70c'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const getWeatherData = async (city) => {
    // Установим состояние загрузки
    citySpan.textContent = 'Загрузка...';
    tempSpan.textContent = '';
    
    try {
        const response = await fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        
        if (!response.ok) {
            if (response.status === 404) {
                citySpan.textContent = `Город "${city}" не найден 🏙️`;
                tempSpan.textContent = '';
            } else {
                throw new Error(`Ошибка HTTP: ${response.status}`);
            }
            return;
        }

        const data = await response.json();
        
        // Отображаем данные
        citySpan.textContent = data.name;
        tempSpan.textContent = `${Math.round(data.main.temp)}°C`;
        
    } catch (error) {
        console.error('Ошибка при получении данных о погоде:', error);
        citySpan.textContent = 'Ошибка загрузки данных ⚠️';
        tempSpan.textContent = '';
    }
};

// Обработчик события: получение погоды при нажатии Enter
cityNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const city = cityNameInput.value.trim();
        
        if (city) {
            getWeatherData(city);
            // cityNameInput.value = ''; // Закомментируем, чтобы город оставался в поле
        } else {
            citySpan.textContent = 'Введите название города';
            tempSpan.textContent = '';
        }
    }
});

// Загружаем погоду для города по умолчанию при загрузке страницы
getWeatherData('Bishkek');