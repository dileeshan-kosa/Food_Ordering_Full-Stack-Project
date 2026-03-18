export const isActiveStyles =
  "text-2xl text-red-700 font-semibold hover:text-red-700 px-4 py-2 duration-all ease-in-out";
export const isNotActiveStyles =
  " text-xl text-textColor hover:text-red-700 duration-100 px-4 py-2 transition-all ease-in-out";

export const statuses = [
  { id: 1, title: "Drinks", category: "drinks" },
  { id: 2, title: "Deserts", category: "deserts" },
  { id: 3, title: "Fruits", category: "fruits" },
  { id: 4, title: "Rice", category: "rice" },
  { id: 5, title: "Curry", category: "curry" },
  { id: 6, title: "Chinese", category: "chinese" },
  { id: 7, title: "Bread", category: "bread" },
];

// export const randomData = [
//   {
//     id: 1,
//     imageURL: "https://firebasestorage.googleapis.com/v0/b/fullstack-food-app-my.appspot.com/o/Images%2F1715222416912_Untitled.jpeg?alt=media&token=6eb25b3d-a7a9-4272-9195-29f4e8ce39e1",
//     product_name: "Biriyani",
//     product_category: "rice",
//     product_price:"30.00"
//   },

//   {
//     id: 2,
//     imageURL: "https://firebasestorage.googleapis.com/v0/b/fullstack-food-app-my.appspot.com/o/Images%2F1715698173784_BBQ-Chicken-8.jpg?alt=media&token=4ebd5e8d-81b7-48b1-8ef2-2ec2eb98a397",
//     product_name: "BBQ Chicken",
//     product_category: "chinese",
//     product_price:"25.00"
//   },

//   {
//     id: 3,
//     imageURL: "https://firebasestorage.googleapis.com/v0/b/fullstack-food-app-my.appspot.com/o/Images%2F1715698731965_pexels-vladimir-11659356.jpg?alt=media&token=6d7a3e42-a433-4096-9e67-d121509722f4",
//     product_name: "Pepsi",
//     product_category: "drinks",
//     product_price:"20.00"
//   },

//   {
//     id: 4,
//     imageURL: "https://firebasestorage.googleapis.com/v0/b/fullstack-food-app-my.appspot.com/o/Images%2F1715698955969_Berry-Cool-Cream-and-Pretzel-Pie_EXPS_GBDBZ21_242812_E01_08_3b.jpg?alt=media&token=4b8322c2-dc4e-4c91-bb90-3708065c7525",
//     product_name: "Strawberry Pretzel Pie",
//     product_category: "deserts",
//     product_price:"30.00"
//   },

//   {
//     id: 5,
//     imageURL:
//     "https://firebasestorage.googleapis.com/v0/b/fullstack-food-app-my.appspot.com/o/Images%2F1715699079866_Chop-Suey-Wikimedia-Commons.jpg?alt=media&token=2b130751-902d-48d0-8b0d-34ee007b9553",
//     product_name: "Chop Suey",
//     product_category: "chinese",
//     product_price:"26.00"
//   },

//   {
//     id: 6,
//     imageURL: "https://firebasestorage.googleapis.com/v0/b/fullstack-food-app-my.appspot.com/o/Images%2F1715699282107_Oranges.jpg?alt=media&token=58edb477-13ee-4c36-b1f6-280eca10475a",
//     product_name: "Orange",
//     product_category: "fruits",
//     product_price:"8.00"
//   }
// ]

export const randomData = [
  {
    id: 1,
    imageURL: "/images/biriyani.jpg",
    product_name: "Biriyani",
    product_category: "rice",
    product_price: "30.00",
  },
  {
    id: 2,
    imageURL: "/images/bbq-chicken.jpg",
    product_name: "BBQ Chicken",
    product_category: "chinese",
    product_price: "25.00",
  },
  {
    id: 3,
    imageURL: "/images/pepsi.jpg",
    product_name: "Pepsi",
    product_category: "drinks",
    product_price: "20.00",
  },
  {
    id: 4,
    imageURL: "/images/strawberry-pie.jpg",
    product_name: "Strawberry Pretzel Pie",
    product_category: "deserts",
    product_price: "30.00",
  },
  {
    id: 5,
    imageURL: "/images/chop-suey.jpg",
    product_name: "Chop Suey",
    product_category: "chinese",
    product_price: "26.00",
  },
  {
    id: 6,
    imageURL: "/images/orange.jpg",
    product_name: "Orange",
    product_category: "fruits",
    product_price: "8.00",
  },
  // Added two new items to make 8 total
  {
    id: 7,
    imageURL: "/images/iced-coffee.jpg",
    product_name: "Iced Coffee",
    product_category: "drinks",
    product_price: "5.00",
  },
  {
    id: 8,
    imageURL: "/images/pancakes.jpg",
    product_name: "Pancakes",
    product_category: "deserts",
    product_price: "12.00",
  },
];
