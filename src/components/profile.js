import one from "../assets/images/img1.jpg";
import two from "../assets/images/img2.jpg";
import three from "../assets/images/img3.jpg";
import four from "../assets/images/img4.jpg";
import five from "../assets/images/img5.png";
import six from "../assets/images/img6.jpg";

function GalleryCard(props) {
  return (
    <div className="gallery">
      <img src={props.pho} alt={props.syn} />
      <h2>{props.syn}</h2>
      <p>{props.desc}</p>
    </div>
  );
}

const photo = [
  {
    url: one,
    title: "Batman",
    description: "Batman is a superhero who fights crime in Gotham City"
  },
  {
    url: two,
    title: "Spiderman",
    description: "Playful young superhero with spider-like abilities"
  },
  {
    url: three,
    title: "Superman",
    description: "Superman possesses immense superhuman strength"
  },
  {
    url: four,
    title: "Ironman",
    description: "A billionaire industrialist and genius inventor"
  },
  {
    url: five,
    title: "Joker",
    description: "A mentally ill party clown and aspiring stand-up comedian"
  },
  {
    url: six,
    title: "Thor",
    description: "Thor is the Asgardian God of Thunder"
  }
];

export { photo };
export default GalleryCard;