import React,{useState} from "react";
import "./App.css";
function App() {
  const [url,setUrl]=useState("");
  const [shortU,setShortU]=useState("");
  const [error, setError]=useState("");
  const [linkData,setLinkData]=useState(null);

  const isValidU=(string)=>{
    try{
      new URL(string);
      return true;
    }catch(_){
      return false;
    }
  };

  const handleSubmit=(e)=>{
    e.preventDefault();
    setError("");
    setShortU("");
    setLinkData(null);

    if(!url.trim()){
      setError("Please enter a URL");
      return;
    }

    if(!isValidU(url)){
      setError("Please enter a valid URL");
      return;
    }

    const shortLink=`https://short.l/${Math.random().toString(36).slice(2,8)}`;
    const creationTime=new Date();
    const expiryTime=new Date(creationTime.getTime()+24*60*60*1000);

    setShortU(shortLink);
    setLinkData({
      originalUrl:url,
      shortUrl:shortLink,
      createdAt:creationTime.toLocaleString(),
      expiresAt:expiryTime.toLocaleString(),
      clicks:0,
      clickDetails:[]
    });

    setUrl("");
  };

  const handleClick=()=>{
    if (!linkData) return;

    const clickInfo={
      timestamp: new Date().toLocaleString(),
      source: document.referrer || "Direct",
      location: "Unknown"
    };

    setLinkData((prev)=>({
      ...prev,
      clicks: prev.clicks + 1,
      clickDetails: [...prev.clickDetails, clickInfo]
    }));

    window.open(linkData.originalUrl,"_blank");
  };

  return (
    <div className="container">
      <h1>URL Shortener with Analytics</h1>
      <div className="input-group">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter URL to shorten"
        />
      </div>
      <button onClick={handleSubmit}>Shorten URL</button>

      {error && <div className="error">{error}</div>}

      {linkData && (
        <div className="result">
          <p><b>Shortened URL:</b> <a href="#!" onClick={handleClick}>{linkData.shortUrl}</a></p>
          <p><b>Created At:</b> {linkData.createdAt}</p>
          <p><b>Expires At:</b> {linkData.expiresAt}</p>
          <p><b>Total Clicks:</b> {linkData.clicks}</p>

          {linkData.clickDetails.length > 0 && (
            <div>
              <h3>Click Details</h3>
              <ul>
                {linkData.clickDetails.map((click, index) => (
                  <li key={index}>
                    <b>Time:</b> {click.timestamp} | 
                    <b> Source:</b> {click.source} | 
                    <b> Location:</b> {click.location}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
