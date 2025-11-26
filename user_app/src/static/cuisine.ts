export type Cuisine =
  | "ITALIAN"
  | "CHINESE"
  | "INDIAN"
  | "MEXICAN"
  | "JAPANESE"
  | "THAI"
  | "AMERICAN"
  | "FRENCH"
  | "MEDITERRANEAN"
  | "KOREAN"
  | "VIETNAMESE"
  | "SPANISH"
  | "GREEK"
  | "TURKISH"
  | "BRAZILIAN"
  | "ARGENTINIAN"
  | "CARIBBEAN"
  | "LEBANESE"
  | "ETHIOPIAN"
  | "RUSSIAN"
  | "GERMAN"
  | "PERSIAN"
  | "SUSHI"
  | "FAST_FOOD"
  | "SEAFOOD"
  | "DESSERTS"
  | "STREET_FOOD"
  | "VEGETARIAN"
  | "VEGAN";

export const CUISINES: {
  key: Cuisine;
  label: string;
  image: string;
}[] = [
  {
    key: "ITALIAN",
    label: "Italian",
    image:
      "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "CHINESE",
    label: "Chinese",
    image:
      "https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "INDIAN",
    label: "Indian",
    image:
      "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "MEXICAN",
    label: "Mexican",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "JAPANESE",
    label: "Japanese",
    image:
      "https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "THAI",
    label: "Thai",
    image:
      "https://rachelcooksthai.com/wp-content/uploads/2012/11/Pad-Thai-New-2.jpg",
  },
  {
    key: "AMERICAN",
    label: "American",
    image:
      "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "FRENCH",
    label: "French",
    image:
      "https://goodcheapeats.com/wp-content/uploads/2015/07/baguette-for-petit-dejeuner.jpg",
  },
  {
    key: "MEDITERRANEAN",
    label: "Mediterranean",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpK8VHdrwafTrTewjSl8g7VWbmKe-7wLaWpg&s",
  },
  {
    key: "KOREAN",
    label: "Korean",
    image:
      "https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "VIETNAMESE",
    label: "Vietnamese",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4JK1VZgafAxBp5gLg7d7fuIItXFnAVgYVbg&s",
  },
  {
    key: "SPANISH",
    label: "Spanish",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi0DDgfVFyy8YcrSt0VHnMIaekVYelXnuaew&s",
  },
  {
    key: "GREEK",
    label: "Greek",
    image:
      "https://images.pexels.com/photos/1058276/pexels-photo-1058276.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "TURKISH",
    label: "Turkish",
    image:
      "https://images.pexels.com/photos/5771639/pexels-photo-5771639.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "BRAZILIAN",
    label: "Brazilian",
    image:
      "https://images.pexels.com/photos/2994607/pexels-photo-2994607.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "ARGENTINIAN",
    label: "Argentinian",
    image:
      "https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "CARIBBEAN",
    label: "Caribbean",
    image:
      "https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "LEBANESE",
    label: "Lebanese",
    image:
      "https://images.pexels.com/photos/7771927/pexels-photo-7771927.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "ETHIOPIAN",
    label: "Ethiopian",
    image:
      "https://images.pexels.com/photos/6032986/pexels-photo-6032986.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "RUSSIAN",
    label: "Russian",
    image:
      "https://images.pexels.com/photos/4397310/pexels-photo-4397310.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "GERMAN",
    label: "German",
    image:
      "https://images.pexels.com/photos/2338503/pexels-photo-2338503.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "PERSIAN",
    label: "Persian",
    image:
      "https://images.pexels.com/photos/7772193/pexels-photo-7772193.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "SUSHI",
    label: "Sushi",
    image:
      "https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "FAST_FOOD",
    label: "Fast Food",
    image:
      "https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "SEAFOOD",
    label: "Seafood",
    image:
      "https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "DESSERTS",
    label: "Desserts",
    image:
      "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "STREET_FOOD",
    label: "Street Food",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "VEGETARIAN",
    label: "Vegetarian",
    image:
      "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    key: "VEGAN",
    label: "Vegan",
    image:
      "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];
