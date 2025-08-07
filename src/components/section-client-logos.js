import React from 'react'

import PropTypes from 'prop-types'

import './section-client-logos.css'

const SectionClientLogos = (props) => {
  return (
    <div className="section-client-logos-section-client-logos">
      <div className="section-client-logos-classcontainergreylight1">
        <div className="section-client-logos-classcontainergreylight2">
          <div className="section-client-logos-frame3466085">
            <img
              alt={props.logocoupaAlt}
              src={props.logocoupaSrc}
              className="section-client-logos-logocoupa"
            />
            <img
              alt={props.logollamasoftAlt}
              src={props.logollamasoftSrc}
              className="section-client-logos-logollamasoft"
            />
            <img
              alt={props.logo1insurerAlt}
              src={props.logo1insurerSrc}
              className="section-client-logos-logo1insurer"
            />
            <img
              alt={props.logoastonmartinAlt}
              src={props.logoastonmartinSrc}
              className="section-client-logos-logoastonmartin"
            />
            <img
              alt={props.logovalpakAlt}
              src={props.logovalpakSrc}
              className="section-client-logos-logovalpak"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

SectionClientLogos.defaultProps = {
  logollamasoftSrc: '/external/logollamasoft1122-q0cj-200h.webp',
  logollamasoftAlt: 'logollamasoft1122',
  logovalpakAlt: 'logovalpak1122',
  logo1insurerSrc: '/external/logo1insurer1122-2lbh-200h.webp',
  logoastonmartinSrc: '/external/logoastonmartin1122-5ko8-200h.webp',
  logovalpakSrc: '/external/logovalpak1122-kfp-200h.webp',
  logocoupaAlt: 'logocoupa1122',
  logo1insurerAlt: 'logo1insurer1122',
  logocoupaSrc: '/external/logocoupa1122-281a-200h.webp',
  logoastonmartinAlt: 'logoastonmartin1122',
}

SectionClientLogos.propTypes = {
  logollamasoftSrc: PropTypes.string,
  logollamasoftAlt: PropTypes.string,
  logovalpakAlt: PropTypes.string,
  logo1insurerSrc: PropTypes.string,
  logoastonmartinSrc: PropTypes.string,
  logovalpakSrc: PropTypes.string,
  logocoupaAlt: PropTypes.string,
  logo1insurerAlt: PropTypes.string,
  logocoupaSrc: PropTypes.string,
  logoastonmartinAlt: PropTypes.string,
}

export default SectionClientLogos
