import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './quad-stats.css'

const QuadStats = (props) => {
  return (
    <div className="quad-stats-quad-stats">
      <div className="quad-stats-data-statistic-block1">
        <span className="quad-stats-text10">
          {props.text ?? (
            <Fragment>
              <span className="quad-stats-text23">25+</span>
            </Fragment>
          )}
        </span>
        <img
          alt={props.line23Alt}
          src={props.line23Src}
          className="quad-stats-line231"
        />
        <span className="quad-stats-text11">
          {props.text1 ?? (
            <Fragment>
              <span className="quad-stats-text21">
                Years designing digital products
              </span>
            </Fragment>
          )}
        </span>
      </div>
      <div className="quad-stats-data-statistic-block2">
        <span className="quad-stats-text12">
          {props.text2 ?? (
            <Fragment>
              <span className="quad-stats-text25">3+</span>
            </Fragment>
          )}
        </span>
        <img
          alt={props.line23Alt1}
          src={props.line23Src1}
          className="quad-stats-line232"
        />
        <span className="quad-stats-text13">
          {props.text3 ?? (
            <Fragment>
              <span className="quad-stats-text19">
                Years designing digital products
              </span>
            </Fragment>
          )}
        </span>
      </div>
      <div className="quad-stats-data-statistic-block3">
        <span className="quad-stats-text14">
          {props.text4 ?? (
            <Fragment>
              <span className="quad-stats-text18">10+</span>
            </Fragment>
          )}
        </span>
        <img
          alt={props.line23Alt2}
          src={props.line23Src2}
          className="quad-stats-line233"
        />
        <span className="quad-stats-text15">
          {props.text5 ?? (
            <Fragment>
              <span className="quad-stats-text22">
                Years designing digital products
              </span>
            </Fragment>
          )}
        </span>
      </div>
      <div className="quad-stats-data-statistic-block4">
        <span className="quad-stats-text16">
          {props.text6 ?? (
            <Fragment>
              <span className="quad-stats-text20">18+</span>
            </Fragment>
          )}
        </span>
        <img
          alt={props.line23Alt3}
          src={props.line23Src3}
          className="quad-stats-line234"
        />
        <span className="quad-stats-text17">
          {props.text7 ?? (
            <Fragment>
              <span className="quad-stats-text24">
                Years designing digital products
              </span>
            </Fragment>
          )}
        </span>
      </div>
    </div>
  )
}

QuadStats.defaultProps = {
  text4: undefined,
  text3: undefined,
  line23Alt3: 'Line23I112',
  line23Alt: 'Line23I112',
  text6: undefined,
  line23Src: '/external/line23i112-uy57.svg',
  text1: undefined,
  text5: undefined,
  line23Src2: '/external/line23i112-uy57.svg',
  text: undefined,
  line23Src1: '/external/line23i112-uy57.svg',
  line23Src3: '/external/line23i112-uy57.svg',
  text7: undefined,
  text2: undefined,
  line23Alt2: 'Line23I112',
  line23Alt1: 'Line23I112',
}

QuadStats.propTypes = {
  text4: PropTypes.element,
  text3: PropTypes.element,
  line23Alt3: PropTypes.string,
  line23Alt: PropTypes.string,
  text6: PropTypes.element,
  line23Src: PropTypes.string,
  text1: PropTypes.element,
  text5: PropTypes.element,
  line23Src2: PropTypes.string,
  text: PropTypes.element,
  line23Src1: PropTypes.string,
  line23Src3: PropTypes.string,
  text7: PropTypes.element,
  text2: PropTypes.element,
  line23Alt2: PropTypes.string,
  line23Alt1: PropTypes.string,
}

export default QuadStats
