import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './idchatbotinitial.css'

const Idchatbotinitial = (props) => {
  return (
    <div className="idchatbotinitial-idchatbotinitial">
      <div className="idchatbotinitial-classsection1">
        <div className="idchatbotinitial-classcontainergreylight1">
          <div className="idchatbotinitial-classcontainergreylight2">
            <span className="idchatbotinitial-text10">
              {props.text ?? (
                <Fragment>
                  <span className="idchatbotinitial-text23">
                    Ask me anything...
                  </span>
                </Fragment>
              )}
            </span>
            <span className="idchatbotinitial-text11">
              {props.text1 ?? (
                <Fragment>
                  <span className="idchatbotinitial-text20">
                    Get instant feedback on your designs from synthetic personas
                    that represent your target market. Iterate faster and build
                    better products with AI-powered user insights.
                  </span>
                </Fragment>
              )}
            </span>
          </div>
        </div>
      </div>
      <div className="idchatbotinitial-classsection2">
        <div className="idchatbotinitial-classcontainergreylight3">
          <div className="idchatbotinitial-classcontainergreylight4">
            <span className="idchatbotinitial-text12">
              {props.text2 ?? (
                <Fragment>
                  <span className="idchatbotinitial-text19">
                    Ask any question (relative)
                  </span>
                </Fragment>
              )}
            </span>
            <span className="idchatbotinitial-text13">
              {props.text3 ?? (
                <Fragment>
                  <span className="idchatbotinitial-text18">
                    This question will be combined with the market context,
                    persona details, and your design to generate realistic AI
                    feedback.
                  </span>
                </Fragment>
              )}
            </span>
            <input
              type="text"
              placeholder={props.textinputPlaceholder}
              className="idchatbotinitial-textinput"
            />
            <div className="idchatbotinitial-frame143">
              <span className="idchatbotinitial-text14">
                {props.text4 ?? (
                  <Fragment>
                    <span className="idchatbotinitial-text22">
                      eg: what is your availability for work
                    </span>
                  </Fragment>
                )}
              </span>
              <div className="idchatbotinitial-container">
                <img
                  alt={props.tablericonsend2Alt}
                  src={props.tablericonsend2Src}
                  className="idchatbotinitial-tablericonsend2"
                />
              </div>
            </div>
            <div className="idchatbotinitial-frame142">
              <div className="idchatbotinitial-frame108">
                <span className="idchatbotinitial-text15">
                  {props.text5 ?? (
                    <Fragment>
                      <span className="idchatbotinitial-text21">Submit</span>
                    </Fragment>
                  )}
                </span>
              </div>
              <div className="idchatbotinitial-frame106">
                <span className="idchatbotinitial-text16">
                  {props.text6 ?? (
                    <Fragment>
                      <span className="idchatbotinitial-text17">Cancel</span>
                    </Fragment>
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

Idchatbotinitial.defaultProps = {
  text6: undefined,
  text3: undefined,
  text2: undefined,
  text1: undefined,
  text5: undefined,
  textinputPlaceholder: 'placeholder',
  text4: undefined,
  text: undefined,
  tablericonsend2Src: '/external/tablericonsend21122-6l79.svg',
  tablericonsend2Alt: 'tablericonsend21122',
}

Idchatbotinitial.propTypes = {
  text6: PropTypes.element,
  text3: PropTypes.element,
  text2: PropTypes.element,
  text1: PropTypes.element,
  text5: PropTypes.element,
  textinputPlaceholder: PropTypes.string,
  text4: PropTypes.element,
  text: PropTypes.element,
  tablericonsend2Src: PropTypes.string,
  tablericonsend2Alt: PropTypes.string,
}

export default Idchatbotinitial
