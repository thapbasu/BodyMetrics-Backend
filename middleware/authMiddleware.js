import jwt from 'jsonwebtoken';

export default function jwtVerify(req, res, next) {
    const authHeader = req.header('Authorization');
    if (!authHeader) return res.status(401).json({ msg: 'No token, authorization denied' });

    const token = authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // { userId, role, name }
        next();
    } catch {
        res.status(401).json({ msg: 'Token is not valid' });
    }
}
