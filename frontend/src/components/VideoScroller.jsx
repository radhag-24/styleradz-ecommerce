// import "./VideoScroller.css";

// function VideoScroller() {
//   const videos = [
//     "/videos/v1.mp4",
//     "/videos/v2.mp4",
//     "/videos/v3.mp4",
//   ];

//   return (
//     <div className="video-container">
//       <div className="video-scroll">

//         {videos.map((video, index) => (
//           <video
//             key={index}
//             src={video}
//             autoPlay
//             loop
//             muted
//             className="video-card"
//           />
//         ))}

//       </div>
//     </div>
//   );
// }

// export default VideoScroller;



import "./VideoScroller.css";

const ads = [
  { id: 1, label: "Summer Sale — Up to 50% Off" },
  { id: 2, label: "New Arrivals Every Friday" },
  { id: 3, label: "Free Shipping Above ₹999" },
  { id: 4, label: "Exclusive Member Discounts" },
  { id: 5, label: "Premium Quality Fabrics" },
];

function VideoScroller() {
  return (
    <div className="scroller-wrapper">
      <div className="scroller-track">
        {[...ads, ...ads].map((ad, index) => (
          <div className="scroller-item" key={index}>
            <span className="scroller-dot">✦</span>
            {ad.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export default VideoScroller;