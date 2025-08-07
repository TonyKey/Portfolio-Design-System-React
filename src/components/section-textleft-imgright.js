import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './section-textleft-imgright.css'

const SectionTextleftImgright = (props) => {
  return (
    <div className="section-textleft-imgright-section-textleft-imgright">
      <div className="section-textleft-imgright-classcontainergreylight">
        <div className="section-textleft-imgright-block-text-bottom">
          <span className="section-textleft-imgright-text1">
            {props.text ?? (
              <Fragment>
                <span className="section-textleft-imgright-text7">
                  PRODUCT DESIGNER
                </span>
              </Fragment>
            )}
          </span>
          <span className="section-textleft-imgright-text2">
            {props.text1 ?? (
              <Fragment>
                <span className="section-textleft-imgright-text6">
                  Validate designs faster and supercharge your workflows.
                </span>
              </Fragment>
            )}
          </span>
          <span className="section-textleft-imgright-text3">
            {props.text2 ?? (
              <Fragment>
                <span className="section-textleft-imgright-text5">
                  Get instant feedback on your designs from synthetic personas
                  that represent your target market. Iterate faster and build
                  better products with AI-powered user insights.
                </span>
              </Fragment>
            )}
          </span>
          <div className="section-textleft-imgright-frame104">
            <div className="section-textleft-imgright-frame80">
              <span className="section-textleft-imgright-text4">
                {props.text3 ?? (
                  <Fragment>
                    <span className="section-textleft-imgright-text8">
                      About this link
                    </span>
                  </Fragment>
                )}
              </span>
            </div>
          </div>
        </div>
        <div className="section-textleft-imgright-container-image"></div>
      </div>
    </div>
  )
}

SectionTextleftImgright.defaultProps = {
  text2: undefined,
  text1: undefined,
  text: undefined,
  text3: undefined,
}

SectionTextleftImgright.propTypes = {
  text2: PropTypes.element,
  text1: PropTypes.element,
  text: PropTypes.element,
  text3: PropTypes.element,
}

export default SectionTextleftImgright
