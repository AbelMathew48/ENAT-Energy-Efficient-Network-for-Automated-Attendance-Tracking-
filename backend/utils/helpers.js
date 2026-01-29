// Utility functions
const formatDate = (date) => {
    return new Date(date).toLocaleDateString();
};

const calculateAttendance = (present, total) => {
    return ((present / total) * 100).toFixed(2);
};

module.exports = { formatDate, calculateAttendance };
