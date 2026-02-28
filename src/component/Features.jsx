import React from "react";

const Features = () => {
  const data = [
    {
      title: "Cross-Platform",
      desc: "Seamlessly manage your travel business across any device.",
      img: "https://vughy.com/images/f_01.png",
    },
    {
      title: "Effortless Reporting",
      desc: "Generate clear, insightful reports with just a few clicks.",
      img: "https://vughy.com/images/f_05.png",
    },
    {
      title: "Engagement Analytics",
      desc: "Measure and optimize user engagement with real-time insights.",
      img: "https://vughy.com/images/f_02.png",
    },
  ];

  return (
    <section className="features">
      <div className="features-header">
        <h2>
          Build a customer-centric <br /> Travel Business
        </h2>
        <p className="sub-text">Business Growth</p>
      </div>

      <div className="features-grid">
        {data.map((item, index) => (
          <div className="feature-card" key={index}>
              <img src={item.img} alt={item.title} />
            {/* <div className="image-box">
            </div> */}
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;