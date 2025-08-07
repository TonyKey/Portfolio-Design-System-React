import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './hero-main.css'

const HeroMain = (props) => {
  return (
    <div id="Hero-main" className="hero-main-hero-main">
      <div className="hero-main-classcontainergreylight">
        <div className="hero-main-hero-content-top">
          <div className="hero-main-frame1171276205">
            <div className="hero-main-frame1171276287">
              <div className="hero-main-frame1171276292">
                <span className="hero-main-text10">
                  {props.text6 ?? (
                    <Fragment>
                      <span className="hero-main-text20">
                        &lt;High Level CTA&gt;
                      </span>
                    </Fragment>
                  )}
                </span>
                <img
                  alt={props.lucidearrowrightAlt}
                  src={props.lucidearrowrightSrc}
                  className="hero-main-lucidearrowright"
                />
              </div>
            </div>
          </div>
          <div className="hero-main-frame1171276206">
            <span className="hero-main-text11">
              {props.text ?? (
                <Fragment>
                  <span className="hero-main-text21">PORTFOLIO</span>
                </Fragment>
              )}
            </span>
            <span className="hero-main-text12">
              {props.text1 ?? (
                <Fragment>
                  <span className="hero-main-text22">
                    <span>Digital/AI Product-</span>
                    <br></br>
                    <span>Designer</span>
                  </span>
                </Fragment>
              )}
            </span>
          </div>
        </div>
        <div className="hero-main-frame14689">
          <div className="hero-main-frame1171276204">
            <span className="hero-main-text13">
              {props.text2 ?? (
                <Fragment>
                  <span className="hero-main-text26">PRODUCT DESIGN</span>
                </Fragment>
              )}
            </span>
            <span className="hero-main-text14">
              {props.text3 ?? (
                <Fragment>
                  <span className="hero-main-text19">
                    I design market leading enterprise software used by Fortune
                    500 customers
                  </span>
                </Fragment>
              )}
            </span>
            <span className="hero-main-text15">
              {props.text4 ?? (
                <Fragment>
                  <span className="hero-main-text17">
                    I have consistently delivered focused business centric UX/UI
                    design to enterprise companies for over 25 years.
                  </span>
                </Fragment>
              )}
            </span>
          </div>
          <div className="hero-main-frame3466107">
            <span className="hero-main-text16">
              {props.text5 ?? (
                <Fragment>
                  <span className="hero-main-text18">
                    Companies currently being served by products I work on:
                  </span>
                </Fragment>
              )}
            </span>
            <div className="hero-main-component88">
              <img
                alt={props.logofordAlt}
                src={props.logofordSrc}
                className="hero-main-logoford"
              />
              <img
                alt={props.logoaldiAlt}
                src={props.logoaldiSrc}
                className="hero-main-logoaldi"
              />
              <img
                alt={props.logoikeaAlt}
                src={props.logoikeaSrc}
                className="hero-main-logoikea"
              />
              <img
                alt={props.logounileverAlt}
                src={props.logounileverSrc}
                className="hero-main-logounilever"
              />
              <img
                alt={props.logobayerAlt}
                src={props.logobayerSrc}
                className="hero-main-logobayer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

HeroMain.defaultProps = {
  logofordAlt: 'logoford1206',
  logoaldiAlt: 'logoaldi1206',
  logounileverSrc: '/external/logounilever1206-t8b-200h.webp',
  logoikeaSrc: '/external/logoikea1206-vj3-200h.webp',
  text4: undefined,
  text5: undefined,
  text3: undefined,
  lucidearrowrightSrc: '/external/lucidearrowright1263-lpe9.svg',
  logounileverAlt: 'logounilever1206',
  logobayerSrc: '/external/logobayer1206-yc4-200h.webp',
  logoaldiSrc: '/external/logoaldi1206-e55l-200w.webp',
  text6: undefined,
  text: undefined,
  text1: undefined,
  logoikeaAlt: 'logoikea1206',
  text2: undefined,
  logobayerAlt: 'logobayer1206',
  lucidearrowrightAlt: 'lucidearrowright1263',
  logofordSrc: '/external/logoford1206-fuil-200h.webp',
}

HeroMain.propTypes = {
  logofordAlt: PropTypes.string,
  logoaldiAlt: PropTypes.string,
  logounileverSrc: PropTypes.string,
  logoikeaSrc: PropTypes.string,
  text4: PropTypes.element,
  text5: PropTypes.element,
  text3: PropTypes.element,
  lucidearrowrightSrc: PropTypes.string,
  logounileverAlt: PropTypes.string,
  logobayerSrc: PropTypes.string,
  logoaldiSrc: PropTypes.string,
  text6: PropTypes.element,
  text: PropTypes.element,
  text1: PropTypes.element,
  logoikeaAlt: PropTypes.string,
  text2: PropTypes.element,
  logobayerAlt: PropTypes.string,
  lucidearrowrightAlt: PropTypes.string,
  logofordSrc: PropTypes.string,
}

export default HeroMain
