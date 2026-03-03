import styles from './WhyChooseSection.module.css'

const WhyChooseSection = ({ 
  title, 
  description, 
  cards,
  backgroundImage 
}) => {
  return (
    <section className={styles.whyChooseBlock}>
      {backgroundImage && (
        <div className={styles.backgroundImage}>
          <img src={backgroundImage} alt="" />
        </div>
      )}
      <div className={styles.container}>
        <div className={styles.whyChooseGrid}>
          <div className={styles.topContent}>
            {title && (
              <h2 
                className={styles.subHeading}
                dangerouslySetInnerHTML={{ __html: title }}
              />
            )}
            {description && (
              <div className={styles.displayBlock}>
                <p className={styles.description}>{description}</p>
              </div>
            )}
          </div>
          <div className={styles.bottomListBox}>
            <div className={styles.zigzagWrapper}>
              {cards && cards.map((card, index) => (
                <div 
                  key={index} 
                  className={`${styles.zigCard} ${styles[`card${index + 1}`]}`}
                >
                  <div className={styles.number}>{card.number}</div>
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
