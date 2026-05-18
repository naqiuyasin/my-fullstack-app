const { body, validationResult } = require('express-validator');

const validateUserInput = [
    body('full_name').notEmpty().withMessage('Full Name is required.'),
    body('email').isEmail().withMessage('Invalid email format.'),
    body('phone').notEmpty().withMessage('Phone Number is required.'),
    body('username').notEmpty().withMessage('Username is required.'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long.'),
    body('confirm_password').custom((value, { req }) => {
        if (value !== req.body.password) {
            throw new Error('Passwords do not match.');
        }
        return true;
    }),
];

const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

module.exports = {
    validateUserInput,
    handleValidationErrors,
};