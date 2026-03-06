import { useOutletContext } from 'react-router-dom';

function About() {
  const { setPageTitle } = useOutletContext();

  // Set banner title
  if (setPageTitle) {
    setPageTitle('About Us');
  }

  return (
    <>
      {/* We Really Are Section */}
      <section className="bussiness-block define_float about-really-section">
        <div className="container">
          <div className="heading-wrapper">
            <h2 className="sub-h2"><span className="orange"> We</span> Really <span className="orange">Are</span></h2>
            <p className="disc"> Chooli is a Native American word for Mountain. To say it correctly pretend you're a train… Choo Choo</p>
          </div>
        </div>
        <div className="botm-aset-col">
          <img src="/chooli/images/graphic-ast-ryt.png" alt="img" />
        </div>
        <div className="container">
          <div className="business-inner-grid">
            <div className="left-img-col-td image-wrapper">
              <img src="/chooli/images/really-sec-img.png" alt="img" />
            </div>
            <div className="ryt-content-td">
              <h2 className="sub-h2"><span className="orange"> Shout It</span> From The Mountain <span className="orange">Top</span></h2>
              <div className="disp-blk">
                <p className="disc">At Chooli Digital Marketing, we're more than just a Louisville digital marketing agency—we're your partner on the journey to business growth. Our mission is simple yet powerful:</p>

                <p className="disc"><span className="black bold-text">"Traversing the ups and downs of digital marketing to reach the top together." </span></p>
                <p className="disc">We know that, just like in life and business, digital marketing has its ups and downs. That's why we're dedicated to being with you every step of the way—explaining every dip, celebrating every peak, and ensuring you always understand what's happening on your journey. But our approach goes beyond business as usual. From the moment we start working together, we ask what local non-profit is closest to your heart. Once you sign on, we commit to donating 10% of your monthly retainer to that cause. At Chooli Digital Marketing, it's not about making the most—it's about making the most impact in the community we call home.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Focus & Commitment Section */}
      <section className="bussiness-block define_float commitment-section bg-grey">
        <div className="container">
          <div className="heading-wrapper">
            <h2 className="sub-h2"><span className="orange"> Our Focus</span> & Commitment to You</h2>
          </div>
        </div>

        <div className="container">
          <div className="business-inner-grid commitment-inner-grid">
            <div className="left-content-td">
              <div className="disp-blk">
                <p className="disc">We specialize in the core digital marketing services that truly make a difference:<span className="orange"> Search Engine Optimization (SEO), Pay-Per-Click (PPC) advertising</span>, and <span className="orange">Web Development</span>. We believe in a blended approach to deliver the highest level of proficiency and getting you the best results for where you're at on your journey. Our goal isn't to offer everything—it's to be the go-to experts in SEO, PPC, and Web Development, driving results that help your business grow sustainably.</p>
              </div>
            </div>
            <div className="ryt-content-td">
              <div className="disp-blk">
                <p className="disc">Transparency is at the heart of everything we do. We believe that you deserve to know what's working, why, and how your marketing investment is driving growth. Whether it's showing you why there's a dip in performance or celebrating the peaks, we're here to guide you through every phase of the journey. Plus, with realistic, affordable pricing, you can trust that you're getting the best value without the hidden fees or surprises.</p>
              </div>
            </div>
            <div className="bottom-content-td">
              <div className="disp-blk">
                <p className="disc text-center">And we don't just work for you—we work with you. At Chooli, your success is our success, that's why we're so passionate about partnering with local businesses to help them thrive.</p>
              </div>
            </div>
          </div>
          <div className="commitment-box-wrapper">
            <div className="commitment-box">
              <h3 className="orange">Personalized Expertise</h3>
              <div className="disp-blk">
                <p className="disc">We take the time to understand your unique business needs and craft strategies that truly align with your goals.</p>
              </div>
            </div>
            <div className="commitment-box">
              <h3 className="orange">Global Knowledge, Local Impact</h3>
              <div className="disp-blk">
                <p className="disc">With every member of our team having global SEO and digital marketing experience, we bring world-class expertise to Louisville's small business community. We've driven results for almost every niche on almost every continent… unfortunately, penguins aren't utilizing Google yet so we can't claim Antarctica.</p>
              </div>
            </div>
            <div className="commitment-box">
              <h3 className="orange">Giving Back</h3>
              <div className="disp-blk">
                <p className="disc">10% of every monthly retainer is donated to a local non-profit of your choice, supporting our shared community.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="bussiness-block define_float founder-section">
        <div className="container">
          <div className="business-inner-grid reverse-grid">
            <div className="left-img-col-td image-wrapper">
              <img src="/chooli/images/founder-img.png" alt="img" />
            </div>
            <div className="ryt-content-td">
              <h2 className="sub-h2">A little about our <span className="orange">Founder, Kie</span></h2>
              <div className="disp-blk">
                <p className="disc"><span className="black bold-text">The wizard behind the curtain</span></p>
                <p className="disc">To keep things short and sweet, hi I'm Kie (like pie but with a K). Evident of my, and Chooli's, name I have a knack for things with uncommon spelling.</p>
                <p className="disc">I started Chooli because I wanted to see a difference in how SEO was offered to businesses. Too often I would talk with business owners around the world who were either:</p>
              </div>
              <ul className="disp-list-blk">
                <li className="disc"><span className="black">1)</span> spending money on digital marketing without understanding what was actually being done, or</li>
                <li className="disc"><span className="black">2)</span> paying far too much for the quality, or amount of services, they were receiving.</li>
              </ul>
            </div>
          </div>
          <div className="business-inner-grid commitment-inner-grid">
            <div className="left-content-td">
              <div className="disp-blk">
                <p className="disc">This frustration, combined with my desire to make a real difference in local communities, led to the creation of Chooli. I believe it's our responsibility to support those who are helping others, which is why we donate 10% of every retainer to a local non-profit of your choice.</p>
              </div>
            </div>
            <div className="ryt-content-td">
              <div className="disp-blk">
                <p className="disc">While my time is largely dedicated to work, family, and coaching cross country for local youth, I wanted to find other ways for Chooli to give back and make a bigger impact—beyond just the businesses we work with. Money may drive the world, but it shouldn't be the only focus.</p>
              </div>
            </div>
            <div className="bottom-content-td text-center">
              <div className="disp-blk">
                <p className="disc text-center">That's why at Chooli, our first priority is giving back and helping others, setting a standard that it's not about making the most, but about making a real difference.</p>
                <p className="disc text-center">That already got more wordy than I wanted so let's connect! I tell everyone at worst you walk away with a bit more SEO knowledge and a new friend, at best we find an option for us to work together and you still make a new friend! I know we'll find a few common interests and probably need a follow up meeting to actually talk the nerdy seo parts.</p>
                <div className="main-btn-all more-news-btn">
                  <a className="awesome-btn grey-border" href="/chooli/contact">
                    <span className="btn-text">Let's Connect!</span>
                    <span className="btn-icon">
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.74932 11.6218L11.3559 1.01522M11.3559 1.01522L3.13581 0.750059M11.3559 1.01522L11.6211 9.23534" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
