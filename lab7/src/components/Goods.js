import GoodsCard from "./GoodsCard";
import mouse from "../assets/goods/mouse.svg";
import keyboard from "../assets/goods/keyboard.svg";
import headset from "../assets/goods/headset.svg";
import monitor from "../assets/goods/monitor.svg";
import flash from "../assets/goods/flash.svg";
import webcam from "../assets/goods/webcam.svg";

const goods = [
  { id: 1, image: mouse, title: "Миша бездротова Logitech M185", price: 549 },
  { id: 2, image: keyboard, title: "Клавіатура механічна Redragon K552", price: 1399 },
  { id: 3, image: headset, title: "Навушники з мікрофоном HyperX Cloud", price: 2799 },
  { id: 4, image: monitor, title: "Монітор 24 IPS Samsung", price: 5499 },
  { id: 5, image: flash, title: "Флешка Kingston 64 ГБ USB 3.2", price: 299 },
  { id: 6, image: webcam, title: "Веб-камера Logitech C920 Full HD", price: 3199 },
];

function Goods() {
  return (
    <>
      <h3>Галерея товарів</h3>
      <div className="goods-gallery">
        {goods.map((g) => (
          <GoodsCard key={g.id} image={g.image} title={g.title} price={g.price} />
        ))}
      </div>
    </>
  );
}

export default Goods;
