const products = [
  {
    id: 1,
    name: 'Диван Мега',
    price: 115000,
    category: 'sofa',
    image: 'images/sofamega.jpg',
    description: '',
    specs: { 'Материал': '', 'Размеры': '', 'Цвет': '' }
  },
  {
    id: 2,
    name: 'Диван Дельта',
    price: 85000,
    category: 'sofa',
    image: 'images/sofadelta.jpg',
    description: '',
    specs: { 'Материал': '', 'Размеры': '', 'Цвет': '' }
  },
  {
    id: 3,
    name: 'Диван Николь |',
    price: 60000,
    category: 'chair',
    image: 'images/chairnikol.jpg',
    description: '',
    specs: { 'Материал': 'Лён, ясень', '': '', 'Цвет': '' }
  },
  {
    id: 4,
    name: 'Диван Престиж',
    price: 22000,
    category: 'chair',
    image: 'images/chairprestige.jpg',
    description: '',
    specs: { 'Материал': '', 'Размеры': '', 'Цвет': '' }
  },
  {
    id: 5,
    name: '',
    price: 666,
    category: '',
    image: '',
    description: '',
    specs: { 'Материал': '', 'Размеры': '', 'Цвет': '' }
  },
  {
    id: 6,
    name: '',
    price: 666,
    category: '',
    image: '',
    description: '',
    specs: { 'Материал': '', 'Размеры': '', 'Цвет': '' }
  },
  {
    id : 7,
    name:"Спальня София",
    price: 95000,
    category: 'bedroom',
    image:'images/bedroomsofia.jpg',
    description: 'Спальня',
    specs: {'Материал': ''  ,'Размеры': '' ,'Цвет': 'Светлый'}
  },
  {
    id: 8,
    name:'Диван Николь ||',
    price: 72000,
    category: 'sofa',
    image: 'images/sofanikol.jpg',
    description:'Диван',
    specs: {"Материал":"","Размеры":"","Цвет":""}
  },
  {
    id: 9,
    name: '',
    price: 666,
    category: '',
    image: '',
    description: '',
    specs: { 'Материал': '', 'Размеры': '', 'Цвет': '' }
  },
  {
    id: 10,
    name: '',
    price: 666,
    category: '',
    image: '',
    description: '',
    specs: { 'Материал': '', 'Размеры': '', 'Цвет': '' }
  },
  {
    id: 11,
    name: '',
    price: 666,
    category: '',
    image: '',
    description: '',
    specs: { 'Материал': '', 'Размеры': '', 'Цвет': '' }
  },
  {
    id: 12,
    name: '',
    price: 666,
    category: '',
    image: '',
    description: '',
    specs: { 'Материал': '', 'Размеры': '', 'Цвет': '' }
  },
  {
    id: 13,
    name: '',
    price: 666,
    category: '',
    image: '',
    description: '',
    specs: { 'Материал': '', 'Размеры': '', 'Цвет': '' }
  },
  {
    id: 14,
    name: '',
    price: 666,
    category: '',
    image: '',
    description: '',
    specs: { 'Материал': '', 'Размеры': '', 'Цвет': '' }
  },
  {
    id: 15,
    name: '',
    price: 666,
    category: '',
    image: '',
    description: '',
    specs: { 'Материал': '', 'Размеры': '', 'Цвет': '' }
  },
];
function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽';
}