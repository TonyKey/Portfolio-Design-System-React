import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './section-feature.css'

const SectionFeature = (props) => {
  return (
    <div className="section-feature-section-feature">
      <div className="section-feature-classcontainergreylight1">
        <div className="section-feature-classcontainergreylight2">
          <img
            alt={props.projectviewAlt}
            src={props.projectviewSrc}
            className="section-feature-projectview"
          />
        </div>
        <div className="section-feature-classcontainergreylight3">
          <div className="section-feature-frame1171276211">
            <span className="section-feature-text10">
              {props.text ?? (
                <Fragment>
                  <span className="section-feature-text19">
                    PRODUCT DESIGNER
                  </span>
                </Fragment>
              )}
            </span>
            <span className="section-feature-text11">
              {props.text1 ?? (
                <Fragment>
                  <span className="section-feature-text17">
                    Validate designs faster and supercharge your workflows.
                  </span>
                </Fragment>
              )}
            </span>
            <span className="section-feature-text12">
              {props.text2 ?? (
                <Fragment>
                  <span className="section-feature-text33">
                    Get instant feedback on your designs from synthetic personas
                    that represent your target market. Iterate faster and build
                    better products with AI-powered user insights.
                  </span>
                </Fragment>
              )}
            </span>
            <div className="section-feature-frame104">
              <div className="section-feature-frame142">
                <div className="section-feature-frame108">
                  <span className="section-feature-text13">
                    {props.text5 ?? (
                      <Fragment>
                        <span className="section-feature-text18">Submit</span>
                      </Fragment>
                    )}
                  </span>
                </div>
                <div className="section-feature-frame106">
                  <span className="section-feature-text14">
                    {props.text6 ?? (
                      <Fragment>
                        <span className="section-feature-text26">Cancel</span>
                      </Fragment>
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="section-feature-classcontainergreylight4">
            <div className="section-feature-frame1091">
              <span className="section-feature-text15">
                {props.text3 ?? (
                  <Fragment>
                    <span className="section-feature-text20">
                      <span className="section-feature-text21">
                        Test Anything
                      </span>
                      <br></br>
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
          <div className="section-feature-classcontainergreylight5">
            <div className="section-feature-frame1092">
              <span className="section-feature-text16">
                {props.text4 ?? (
                  <Fragment>
                    <span className="section-feature-text27">
                      <span className="section-feature-text28">
                        Test Anything
                      </span>
                      <br></br>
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
    </div>
  )
}

SectionFeature.defaultProps = {
  text1: undefined,
  text5: undefined,
  text: undefined,
  text3: undefined,
  projectviewSrc: '/external/projectview1122-uqac-600h.webp',
  text6: undefined,
  projectviewAlt: 'Projectview1122',
  text4: undefined,
  text2: undefined,
}

SectionFeature.propTypes = {
  text1: PropTypes.element,
  text5: PropTypes.element,
  text: PropTypes.element,
  text3: PropTypes.element,
  projectviewSrc: PropTypes.string,
  text6: PropTypes.element,
  projectviewAlt: PropTypes.string,
  text4: PropTypes.element,
  text2: PropTypes.element,
}

export default SectionFeature
