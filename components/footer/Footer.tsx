import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXTwitter,
  faInstagram,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <footer>
      <div className="flex flex-col items-center gap-8 px-4 py-8 text-fairwindblue cursor-no-drop md:flex-row md:items-start md:justify-center md:gap-20 md:px-8">
        <div className="text-lg text-accent">© Lavelle Ali 2026</div>
        <div className="grid gap-8 text-left sm:grid-cols-2">
          <div>
            <div className="text-xl text-blue-500 font-bold">Contact</div>
            <div className="w-20 border border-accent mb-2"></div>
            <div className="text-blue-600 dark:text-blue-500">
              <ul className="flex flex-col gap-2">
                <li>Email: FieldlogRep@email.com</li>
                <li>Phone: 340-561-7892</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center cursor-not-allowed">
            <div className="text-2xl text-blue-500 font-bold mb-2">
              Follow Us!
            </div>
            <div className="w-50 border border-accent"></div>
            <div className="flex gap-4 text-xl text-blue-500 mt-2">
              <FontAwesomeIcon icon={faXTwitter} />
              <FontAwesomeIcon icon={faInstagram} />
              <FontAwesomeIcon icon={faFacebook} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
