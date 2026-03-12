const WhyChooseSection = ({
  title,
  description,
  cards,
  backgroundImage
}) => {
  return (
    <section className="why-choose-blk define_float">
      {backgroundImage && (
        <div className="why-choode-bg">
          <img src={backgroundImage} alt="" />
        </div>
      )}
      <div className="container">
        <div className="why-choose-blk-grid">
          <div className="top-content">
            {title && (
              <div
                className="sub-h2"
                dangerouslySetInnerHTML={{ __html: title }}
              />
            )}
            {description && (
              <div className="disp-blk">
                <div className="disc" dangerouslySetInnerHTML={{ __html: description }} />
              </div>
            )}
          </div>
          <div className="bottom-list-box">
            <div className="zigzag-wrapper">
              {cards && cards.map((card, index) => (
                <div
                  key={index}
                  className={`zig-card card-${index + 1}`}
                >
                  <div className="number">{card.number}</div>
                  <h3 dangerouslySetInnerHTML={{ __html: card.title }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseSection
