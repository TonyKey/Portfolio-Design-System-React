import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './section-textleft-imgright1.css'

const SectionTextleftImgright1 = (props) => {
  return (
    <div className="section-textleft-imgright1-section-textleft-imgright">
      <div className="section-textleft-imgright1-classcontainergreylight">
        <div className="section-textleft-imgright1-container-image"></div>
        <div className="section-textleft-imgright1-block-text-bottom">
          <span className="section-textleft-imgright1-text1">
            {props.text ?? (
              <Fragment>
                <span className="section-textleft-imgright1-text5">
                  PRODUCT DESIGNER
                </span>
              </Fragment>
            )}
          </span>
          <span className="section-textleft-imgright1-text2">
            {props.text1 ?? (
              <Fragment>
                <span className="section-textleft-imgright1-text8">
                  Validate designs faster and supercharge your workflows.
                </span>
              </Fragment>
            )}
          </span>
          <span className="section-textleft-imgright1-text3">
            {props.text2 ?? (
              <Fragment>
                <span className="section-textleft-imgright1-text6">
                  Get instant feedback on your designs from synthetic personas
                  that represent your target market. Iterate faster and build
                  better products with AI-powered user insights.
                </span>
              </Fragment>
            )}
          </span>
          <div className="section-textleft-imgright1-frame104">
            <div className="section-textleft-imgright1-frame80">
              <span className="section-textleft-imgright1-text4">
                {props.text3 ?? (
                  <Fragment>
                    <span className="section-textleft-imgright1-text7">
                      About this link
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

SectionTextleftImgright1.defaultProps = {
  text: undefined,
  text2: undefined,
  text3: undefined,
  text1: undefined,
}

SectionTextleftImgright1.propTypes = {
  text: PropTypes.element,
  text2: PropTypes.element,
  text3: PropTypes.element,
  text1: PropTypes.element,
}

export default SectionTextleftImgright1
