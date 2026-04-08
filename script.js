class FormValidation {
    selectors = {
        form: '[data-js-form]',
        formItemErrors: '[data-js-form-item-errors]',
        formGroup: '[data-js-form-group]',
        password: '[data-js-password]',
        repeatPassword: '[data-js-repeat-password]',
        repeatPasswordAttr: 'data-js-repeat-password',
    }
    errorMessages = {
        valueMissing: () => 'Пожалуйста, заполните это поле',
        typeMismatch: () => 'Введите корректный email',
        patternMismatch: ({ title }) => title || 'Данные не соответствуют формату',
        tooShort: ({ minLength }) => `Слишком короткое значение, минимум символов - ${minLength}`,
        tooLong: ({ maxLength }) => `Слишком длинное значение, ограничение символов - ${maxLength}`,
        customError: ({ validationMessage }) => validationMessage,
    }
    constructor() {
        this.bindEvents()
    }
    validateElem(controlElement) {
        if (controlElement.hasAttribute(this.selectors.repeatPasswordAttr)) {
            const password = document.querySelector(this.selectors.password)
            this.validatePasswordMatch(password, controlElement)
        }

        const errors = controlElement.validity
        const errorMessages = []
        Object.entries(this.errorMessages).forEach(([errorType, getErrorMessage]) => {
            if (errors[errorType]) {
                errorMessages.push(getErrorMessage(controlElement))
            }
        })
        this.manageErrors(controlElement, errorMessages)

        const isValid = errorMessages.length === 0

        controlElement.setAttribute('aria-invalid', String(!isValid))

        return isValid
    }
    manageErrors(controlElement, errorMessages) {
        const errorsElement = controlElement.closest(this.selectors.formGroup).querySelector(this.selectors.formItemErrors)

        errorsElement.innerHTML = errorMessages.map((message) => message).join(', ')
    }
    onBlur(event) {
        const { target } = event

        if (!(target instanceof HTMLElement)) return

        const isFormElem = target.closest(this.selectors.form)
        const isRequired = target.required

        if (isFormElem && isRequired) {
            this.validateElem(target)
        }
    }
    onChange(event) {
        const { target } = event
        const isRequired = target.required
        const isToggleType = ['radio', 'checkbox'].includes(target.type)
        if (isToggleType && isRequired) {
            this.validateElem(target)
        }
        if (target.matches(this.selectors.password)) {
            const repeatPassword = document.querySelector(this.selectors.repeatPassword)
            if (repeatPassword.value) {
                this.validateElem(repeatPassword)
            }
        }
    }
    onSubmit(event) {
        const isFormElement = event.target.matches(this.selectors.form)

        if (!isFormElement) return

        const requiredControlElements = [...event.target.elements].filter(({ required }) => required)
        let isFormValid = true
        let firstInvalidElement = null

        requiredControlElements.forEach((element) => {
            const isValid = this.validateElem(element)
            if (!isValid) {
                isFormValid = false
                if (!firstInvalidElement) {
                    firstInvalidElement = element
                }
            }
        })
        if (!isFormValid) {
            event.preventDefault()
            firstInvalidElement.focus()
        }
    }
    bindEvents() {
        document.addEventListener('blur', (event) => {
            this.onBlur(event)
        }, { capture: true })
        document.addEventListener('change', (event) => {
            this.onChange(event)
        })
        document.addEventListener('submit', (event) => {
            this.onSubmit(event)
        })
    }
    validatePasswordMatch(passwordEl, confirmEl) {
        if (!passwordEl.value || !confirmEl.value) return true

        const isMatch = passwordEl.value === confirmEl.value

        confirmEl.setCustomValidity(
            isMatch ? '' : 'Пароли не совпадают'
        )

        return isMatch
    }
}

new FormValidation()