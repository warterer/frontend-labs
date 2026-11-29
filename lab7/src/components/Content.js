import React from "react";
import Image from "./Image";
import cityImg from "../assets/city.jpg";

const STEP = 1.2;
const MIN_WIDTH = 50;
const MAX_WIDTH = 2000;
const START_WIDTH = 600;

class Content extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      markedB: false,
      images: [{ id: 1, width: START_WIDTH }],
      nextId: 2,
    };
  }

  toggleMark = () => {
    this.setState({ markedB: !this.state.markedB });
  };

  addImage = () => {
    const newImages = [...this.state.images];
    newImages.push({ id: this.state.nextId, width: START_WIDTH });
    this.setState({ images: newImages, nextId: this.state.nextId + 1 });
  };

  resizeLast = (factor) => {
    const newImages = [...this.state.images];
    if (newImages.length === 0) return;

    const last = newImages[newImages.length - 1];
    let newWidth = Math.round(last.width * factor);

    if (newWidth > MAX_WIDTH) newWidth = MAX_WIDTH;
    if (newWidth < MIN_WIDTH) newWidth = MIN_WIDTH;

    last.width = newWidth;
    this.setState({ images: newImages });
  };

  grow = () => this.resizeLast(STEP);
  shrink = () => this.resizeLast(1 / STEP);

  removeImage = () => {
    const newImages = [...this.state.images];
    newImages.pop();
    this.setState({ images: newImages });
  };

  render() {
    const { markedB, images } = this.state;
    const empty = images.length === 0;
    return (
      <>
        <h3
          className={"clickable" + (markedB ? " mark-b" : "")}
          onClick={this.toggleMark}
        >
          Мої хобі
        </h3>
        <ul>
          <li>Читання книг</li>
          <li>Гра в комп'ютерні ігри</li>
          <li>Спорт</li>
        </ul>

        <h3>Мої улюблені фільми</h3>
        <ol>
          <li>"Безславні виродки", 2009</li>
          <li>"Інтерстеллар", 2014</li>
          <li>"Форест Гамп", 1994</li>
        </ol>

        <h3>Моє улюблене місто — Львів</h3>
        <p>
          Серед усіх місць, де мені вдалося побувати, найбільше серце зачепив
          саме Львів. Це місто має неповторну атмосферу затишку, де
          переплітаються дух історії, аромат свіжообсмаженої кави та звуки джазу
          з вуличних кав’ярень. Мене вразила старовинна архітектура Площі Ринок,
          величний Домініканський собор і, звісно ж, краєвид, що відкривається з
          Високого Замку на заході сонця. Кожна прогулянка бруківкою
          відчувається як маленька подорож у часі, а гостинність місцевих
          жителів та затишні дворики залишають найтепліші спогади.
        </p>

        <div id="gallery">
          {images.map((img) => (
            <Image
              key={img.id}
              src={cityImg}
              alt="Львів - фото"
              width={img.width}
              href="https://city-adm.lviv.ua/"
            />
          ))}
        </div>

        <div id="controls">
          <button type="button" onClick={this.addImage}>
            Додати
          </button>
          <button type="button" onClick={this.grow} disabled={empty}>
            Збільшити
          </button>
          <button type="button" onClick={this.shrink} disabled={empty}>
            Зменшити
          </button>
          <button type="button" onClick={this.removeImage} disabled={empty}>
            Видалити
          </button>
        </div>
      </>
    );
  }
}

export default Content;
