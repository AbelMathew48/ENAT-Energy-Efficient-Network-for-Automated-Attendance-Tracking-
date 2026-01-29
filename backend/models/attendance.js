// Attendance Model
class Attendance {
    constructor(id, userId, date, status) {
        this.id = id;
        this.userId = userId;
        this.date = date;
        this.status = status;
    }
}

module.exports = Attendance;
