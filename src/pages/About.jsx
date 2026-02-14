import { assets } from "../assets/assets"
import Title from "../components/Title"
import NewsletterBox from '../components/NewsletterBox';


const About = () => {
    return (
        <div>
            <div className="text-2xl text-center pt-8 border-t">
                <Title text1={"ABOUT"} text2={"US"} />
            </div>
            <div className="my-10 flex flex-col md:flex-row gap-16">
                <img className="w-full md:max-w-[450px]" src={assets.about_img} alt="about" />
                <div className="flex flex-col justify-center gap-6 md:-2/4 text-gray-600">
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aliquid nisi amet natus. Voluptatum perferendis architecto praesentium fugiat hic sed officia, placeat excepturi laborum, dolores fugit! Quidem quis voluptatem vel hic?</p>
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veritatis neque, molestias at eveniet aperiam recusandae temporibus ex enim sunt, explicabo facere non ut eaque sapiente delectus eum dolor culpa eligendi?</p>
                    <b className="text-gray-800">Our Mission</b>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto perspiciatis cumque neque animi obcaecati autem voluptatem velit quae. Quas ipsam beatae doloribus et maxime vero deserunt consequuntur perferendis odit molestiae?</p>
                </div>
            </div>
            <div className="text-xl py-4">
                <Title text1={"WHY"} text2={"CHOOSE US"} />
            </div>
            <div className="flex flex-col md:flex-row text-sm mb-20">
                <div className="border px-10 md: px-16 py-8 sm:py-20 flex flex-col gap-5">
                    <b>Quality Assurance:</b>
                    <p className="text-gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea voluptates beatae inventore accusamus aliquid possimus vero, ab eaque commodi minima aspernatur! Quis tempora provident reprehenderit accusamus deserunt pariatur laudantium molestias.</p>
                </div>
                <div className="border px-10 md: px-16 py-8 sm:py-20 flex flex-col gap-5">
                    <b>Convenience:</b>
                    <p className="text-gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea voluptates beatae inventore accusamus aliquid possimus vero, ab eaque commodi minima aspernatur! Quis tempora provident reprehenderit accusamus deserunt pariatur laudantium molestias.</p>
                </div>
                <div className="border px-10 md: px-16 py-8 sm:py-20 flex flex-col gap-5">
                    <b>Exceptional Customer Service:</b>
                    <p className="text-gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea voluptates beatae inventore accusamus aliquid possimus vero, ab eaque commodi minima aspernatur! Quis tempora provident reprehenderit accusamus deserunt pariatur laudantium molestias.</p>
                </div>
            </div>
            <NewsletterBox />
        </div>
    )
}

export default About
