import React, { useState, Fragment } from 'react'

import PropTypes from 'prop-types'

import './section-header.css'

const SectionHeader = (props) => {
  const [isVisible, setIsVisible] = useState(true)
  return (
    <div className="section-header-section-header">
      <div className="section-header-classcontainergreylight1">
        <div className="section-header-classcontainergreylight2">
          <span className="section-header-eyebrow">
            {props.eyebrow ?? (
              <Fragment>
                <span className="section-header-text2">Featured Project</span>
              </Fragment>
            )}
          </span>
          <span className="section-header-text1">
            {props.text1 ?? (
              <Fragment>
                <span className="section-header-text3">userable.ai</span>
              </Fragment>
            )}
          </span>
        </div>
        <div className="section-header-classcontainergreylight3"></div>
      </div>
    </div>
  )
}

SectionHeader.defaultProps = {
  eyebrow: undefined,
  text1: undefined,
}

SectionHeader.propTypes = {
  eyebrow: PropTypes.element,
  text1: PropTypes.element,
}

export default SectionHeader
