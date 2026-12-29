import one from "../assets/one.jpg"
import two from "../assets/two.jpg"
import three from "../assets/three.jpg"
function Product()
{
    return(
        <div class="products">
        <div class="box">
            <img src={one} alt="games" width="300px"/>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident sed laborum perferendis doloremque magnam! Est ullam dolor molestias. Earum, beatae.</p>
     </div>
     <div class="box">
            <img src={two} alt="games" width="300px"/>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident sed laborum perferendis doloremque magnam! Est ullam dolor molestias. Earum, beatae.</p>
     </div><div class="box">
            <img src={three} alt="games" width="300px"/>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident sed laborum perferendis doloremque magnam! Est ullam dolor molestias. Earum, beatae.</p>
     </div>
     </div>
    )
}
export default Product