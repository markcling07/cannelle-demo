'use client'

import Link from 'next/link'
import { useActionState } from 'react'

import { submitEnquiry, type EnquiryField, type EnquiryState } from '@/app/(frontend)/enquiry-actions'
import { t, type Locale } from '@/lib/locale'

const initial: EnquiryState = { status: 'idle' }

const ERROR_TEXT = {
  required: 'errRequired',
  email: 'errEmail',
  consent: 'errConsent',
} as const

export function QuickQuoteForm({
  locale,
  productId,
  productTitle,
}: {
  locale: Locale
  productId: number
  productTitle: string
}) {
  const [state, formAction, pending] = useActionState(submitEnquiry, initial)

  if (state.status === 'ok') {
    return (
      <div className="quick-quote__done" role="status">
        <p>{t('enquiryThanks', locale)}</p>
        <p>{t('enquiryDemoNote', locale)}</p>
      </div>
    )
  }

  const values = state.values ?? {}
  const error = (field: EnquiryField) => state.errors?.[field]

  const describe = (field: EnquiryField) =>
    error(field) ? { 'aria-invalid': true, 'aria-describedby': `qq-${field}-error` } : {}

  const errorText = (field: EnquiryField) => {
    const code = error(field)
    return code ? (
      <p id={`qq-${field}-error`} className="field__error">
        {t(ERROR_TEXT[code], locale)}
      </p>
    ) : null
  }

  const optional = <span className="field__optional"> ({t('optional', locale)})</span>

  return (
    <form action={formAction} className="quick-quote" noValidate>
      <h2 className="quick-quote__title">{t('requestQuote', locale)}</h2>
      <p className="quick-quote__product">{productTitle}</p>

      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="type" value="quote" />
      <input type="hidden" name="product" value={productId} />

      <div className="form-trap" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="qq-name">{t('fullName', locale)}</label>
          <input
            id="qq-name"
            name="name"
            className="input"
            autoComplete="name"
            required
            defaultValue={values.name}
            {...describe('name')}
          />
          {errorText('name')}
        </div>

        <div className="field">
          <label htmlFor="qq-email">{t('emailAddress', locale)}</label>
          <input
            id="qq-email"
            name="email"
            type="email"
            className="input"
            autoComplete="email"
            required
            defaultValue={values.email}
            {...describe('email')}
          />
          {errorText('email')}
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="qq-company">
            {t('companyName', locale)}
            {optional}
          </label>
          <input
            id="qq-company"
            name="company"
            className="input"
            autoComplete="organization"
            defaultValue={values.company}
          />
        </div>

        <div className="field">
          <label htmlFor="qq-country">
            {t('country', locale)}
            {optional}
          </label>
          <input
            id="qq-country"
            name="country"
            className="input"
            autoComplete="country-name"
            defaultValue={values.country}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="qq-message">{t('message', locale)}</label>
        <textarea
          id="qq-message"
          name="message"
          className="input"
          rows={4}
          required
          defaultValue={values.message}
          {...describe('message')}
        />
        {errorText('message')}
      </div>

      <div className="check">
        <input id="qq-consent" name="consent" type="checkbox" required {...describe('consent')} />
        <div>
          <label htmlFor="qq-consent">{t('consent', locale)}</label>{' '}
          <Link href={`/${locale}/privacy`}>{t('readPrivacy', locale)}</Link>
          {errorText('consent')}
        </div>
      </div>

      <button type="submit" className="btn btn--primary" disabled={pending}>
        {t('sendEnquiry', locale)}
      </button>

      {state.status === 'invalid' ? (
        <p className="form-error" role="alert">
          {t('errFixForm', locale)}
        </p>
      ) : null}
      {state.status === 'error' ? (
        <p className="form-error" role="alert">
          {t('subscribeError', locale)}
        </p>
      ) : null}
    </form>
  )
}
