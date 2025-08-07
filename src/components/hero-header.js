import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './hero-header.css'

const HeroHeader = (props) => {
  return (
    <div
      className={`hero-header-hero-header thq-section-padding ${props.rootClassName} `}
    >
      <div className="hero-header-classcontainergreylight1">
        <div className="hero-header-classcontainergreylight2">
          <div className="hero-header-frame107">
            <span className="hero-header-text10">
              {props.text ?? (
                <Fragment>
                  <span className="hero-header-text37">
                    <span className="hero-header-text38">
                      UX/Product Designer
                    </span>
                    <br></br>
                  </span>
                </Fragment>
              )}
            </span>
            <span className="hero-header-text11">
              {props.text1 ?? (
                <Fragment>
                  <span className="hero-header-text29">
                    <span>
                      Works directly with Figma via the plugin.
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                    <br></br>
                    <span>Send your figma frames directly to projects.</span>
                    <br></br>
                  </span>
                </Fragment>
              )}
            </span>
          </div>
        </div>
        <div className="hero-header-classcontainergreylight3">
          <div className="hero-header-frame108">
            <span className="hero-header-text12">
              {props.text2 ?? (
                <Fragment>
                  <span className="hero-header-text26">
                    <span className="hero-header-text27">
                      Skills and Software
                    </span>
                    <br></br>
                  </span>
                </Fragment>
              )}
            </span>
            <span className="hero-header-text13">
              {props.text3 ?? (
                <Fragment>
                  <span className="hero-header-text16">
                    <span>
                      Fast and direct access to your created personas.
                    </span>
                    <br></br>
                    <span>
                      Reuse and improve on user personas across projects.
                    </span>
                    <br></br>
                    <span>Get instant feedback and user information.</span>
                  </span>
                </Fragment>
              )}
            </span>
          </div>
        </div>
        <div className="hero-header-classcontainergreylight4">
          <div className="hero-header-frame109">
            <span className="hero-header-text14">
              {props.text4 ?? (
                <Fragment>
                  <span className="hero-header-text34">
                    <span className="hero-header-text35">Experience</span>
                    <br></br>
                  </span>
                </Fragment>
              )}
            </span>
            <span className="hero-header-text15">
              {props.text5 ?? (
                <Fragment>
                  <span className="hero-header-text22">
                    <span>Test uploaded image or imported Figma designs</span>
                    <br></br>
                    <span>
                      Test concepts and ideas for new products or features
                    </span>
                  </span>
                </Fragment>
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

HeroHeader.defaultProps = {
  text3: undefined,
  text5: undefined,
  text2: undefined,
  rootClassName: '',
  text1: undefined,
  text4: undefined,
  text: undefined,
}

HeroHeader.propTypes = {
  text3: PropTypes.element,
  text5: PropTypes.element,
  text2: PropTypes.element,
  rootClassName: PropTypes.string,
  text1: PropTypes.element,
  text4: PropTypes.element,
  text: PropTypes.element,
}

export default HeroHeader
