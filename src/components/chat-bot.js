import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './chat-bot.css'

const ChatBot = (props) => {
  return (
    <div className={`chat-bot-chat-bot ${props.rootClassName} `}>
      <div className="chat-bot-classbotheader">
        <div className="chat-bot-classheaderlogo">
          <img
            alt={props.lucidebotAlt}
            src={props.lucidebotSrc}
            className="chat-bot-lucidebot1"
          />
          <span className="chat-bot-text10">
            {props.text3 ?? (
              <Fragment>
                <span className="chat-bot-text20">Virtual Tony</span>
              </Fragment>
            )}
          </span>
        </div>
        <img
          alt={props.tablericonxAlt}
          src={props.tablericonxSrc}
          className="chat-bot-tablericonx"
        />
      </div>
      <div className="chat-bot-chat-container">
        <div className="chat-bot-conversation">
          <div className="chat-bot-input-bubble">
            <span className="chat-bot-text11">
              {props.text6 ?? (
                <Fragment>
                  <span className="chat-bot-text19">
                    What is your availability for work?
                  </span>
                </Fragment>
              )}
            </span>
          </div>
          <div className="chat-bot-bot-response">
            <img
              alt={props.lucidebotAlt1}
              src={props.lucidebotSrc1}
              className="chat-bot-lucidebot2"
            />
            <span className="chat-bot-text12">
              {props.text7 ?? (
                <Fragment>
                  <span className="chat-bot-text24">
                    My current role has a one month notice period, subject to
                    contract. Throw in a helicopter though and I&apos;ll leave
                    at lunchtime.
                  </span>
                </Fragment>
              )}
            </span>
          </div>
        </div>
      </div>
      <div className="chat-bot-instructions">
        <span className="chat-bot-text13">
          {props.text ?? (
            <Fragment>
              <span className="chat-bot-text21">
                Ask any question (relative)
              </span>
            </Fragment>
          )}
        </span>
        <span className="chat-bot-text14">
          {props.text1 ?? (
            <Fragment>
              <span className="chat-bot-text18">
                This question will be combined with the market context, persona
                details, and your design to generate realistic AI feedback.
              </span>
            </Fragment>
          )}
        </span>
      </div>
      <div className="chat-bot-frame84">
        <span className="chat-bot-text15">
          {props.text2 ?? (
            <Fragment>
              <span className="chat-bot-text25">
                eg: what is your availability for work
              </span>
            </Fragment>
          )}
        </span>
        <img
          alt={props.tablericonsend2Alt}
          src={props.tablericonsend2Src}
          className="chat-bot-tablericonsend2"
        />
      </div>
      <div className="chat-bot-button-array">
        <div className="chat-bot-frame108">
          <span className="chat-bot-text16">
            {props.text4 ?? (
              <Fragment>
                <span className="chat-bot-text23">Contact</span>
              </Fragment>
            )}
          </span>
        </div>
        <div className="chat-bot-frame106">
          <span className="chat-bot-text17">
            {props.text5 ?? (
              <Fragment>
                <span className="chat-bot-text22">Close</span>
              </Fragment>
            )}
          </span>
        </div>
      </div>
    </div>
  )
}

ChatBot.defaultProps = {
  tablericonxSrc: '/external/tablericonx1122-8x7.svg',
  lucidebotAlt1: 'lucidebot1206',
  tablericonsend2Src: '/external/tablericonsend21122-0p6h.svg',
  text1: undefined,
  text6: undefined,
  text3: undefined,
  tablericonxAlt: 'tablericonx1122',
  lucidebotAlt: 'lucidebot1206',
  rootClassName: '',
  text: undefined,
  text5: undefined,
  text4: undefined,
  tablericonsend2Alt: 'tablericonsend21122',
  lucidebotSrc: '/external/lucidebot1206-eest.svg',
  text7: undefined,
  text2: undefined,
  lucidebotSrc1: '/external/lucidebot1206-mdz.svg',
}

ChatBot.propTypes = {
  tablericonxSrc: PropTypes.string,
  lucidebotAlt1: PropTypes.string,
  tablericonsend2Src: PropTypes.string,
  text1: PropTypes.element,
  text6: PropTypes.element,
  text3: PropTypes.element,
  tablericonxAlt: PropTypes.string,
  lucidebotAlt: PropTypes.string,
  rootClassName: PropTypes.string,
  text: PropTypes.element,
  text5: PropTypes.element,
  text4: PropTypes.element,
  tablericonsend2Alt: PropTypes.string,
  lucidebotSrc: PropTypes.string,
  text7: PropTypes.element,
  text2: PropTypes.element,
  lucidebotSrc1: PropTypes.string,
}

export default ChatBot
