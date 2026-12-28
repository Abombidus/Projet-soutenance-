import { assets } from "@/assets/frontend_assets/assets";
import "./appDownload.scss";

function AppDownload() {
  return (
    <div className="app-download" id="app-download">
      <p>
        For Better Experience Download <br />
        Tomato App
      </p>
      <div className="app-download-platform">
        <img src={assets.play_store} alt="Play store logo" />
        <img src={assets.app_store} alt="App store logo" />
      </div>
    </div>
  );
}

export default AppDownload;
