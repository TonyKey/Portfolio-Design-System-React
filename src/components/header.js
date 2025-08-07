import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './header.css'

const Header = (props) => {
  return (
    <div
      className={`header-header thq-section-padding ${props.rootClassName} `}
    >
      <div className="header-container thq-section-padding">
        <div className="header-i-dfloatingheadernav">
          <div className="header-idlogo">
            <img
              alt={props.unionAlt}
              src={props.unionSrc}
              className="header-union"
            />
            <span className="header-text10">
              {props.text ?? (
                <Fragment>
                  <span className="header-text18">
                    <span className="header-text19">TonyKey</span>
                    <span>.design</span>
                  </span>
                </Fragment>
              )}
            </span>
          </div>
          <div className="header-classcentre-i-dnavlinks">
            <span className="header-text11">
              {props.text1 ?? (
                <Fragment>
                  <span className="header-text22">About</span>
                </Fragment>
              )}
            </span>
            <span className="header-text12">
              {props.text2 ?? (
                <Fragment>
                  <span className="header-text23">Process</span>
                </Fragment>
              )}
            </span>
            <span className="header-text13">
              {props.text3 ?? (
                <Fragment>
                  <span className="header-text25">Experience</span>
                </Fragment>
              )}
            </span>
            <span className="header-text14">
              {props.text4 ?? (
                <Fragment>
                  <span className="header-text24">Case Studies</span>
                </Fragment>
              )}
            </span>
          </div>
          <button className="header-classmenurightbuttons">
            <div className="header-frame79">
              <span className="header-text15">
                {props.text5 ?? (
                  <Fragment>
                    <span className="header-text21">Contact</span>
                  </Fragment>
                )}
              </span>
            </div>
            <div className="header-frame78">
              <span className="header-text16">
                {props.text6 ?? (
                  <Fragment>
                    <span className="header-text17">Customer Portal</span>
                  </Fragment>
                )}
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

Header.defaultProps = {
  unionAlt: 'Union1123',
  rootClassName: '',
  text6: undefined,
  text: undefined,
  text5: undefined,
  text1: undefined,
  text2: undefined,
  unionSrc: '/external/union1123-svgg.svg',
  text4: undefined,
  text3: undefined,
}

Header.propTypes = {
  unionAlt: PropTypes.string,
  rootClassName: PropTypes.string,
  text6: PropTypes.element,
  text: PropTypes.element,
  text5: PropTypes.element,
  text1: PropTypes.element,
  text2: PropTypes.element,
  unionSrc: PropTypes.string,
  text4: PropTypes.element,
  text3: PropTypes.element,
}

export default Header
