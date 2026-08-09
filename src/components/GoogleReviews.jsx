import { useEffect } from "react";

function GoogleReviews() {
  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://elfsightcdn.com/platform.js"]'
    );

    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://elfsightcdn.com/platform.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div
      className="elfsight-app-373751fc-6f19-42b4-b4fe-72208b7520ba"
      data-elfsight-app-lazy
    />
  );
}

export default GoogleReviews;