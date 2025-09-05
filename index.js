const weekDays = document.querySelector(".week-days");
const date = document.querySelector(".date");
const time = document.querySelector(".time");

const day = date.querySelector(".day")
const month = date.querySelector(".month")
const year = date.querySelector(".year")

const hours = time.querySelector(".hours")
const minutes = time.querySelector(".minutes")
const seconds = time.querySelector(".seconds")

function getCurrentDay() {
    let days = [
        "Sunday",
        "Monday",
        "Tiusday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
    ];

    let today = new Date();

    return days[today.getDay()]
}

let CurrentDay = getCurrentDay()
weekDays.innerHTML = CurrentDay,

    Date.prototype.fromaDate = function (fromaDate = ".dd-mm-yyyy") {
        const replaces = {
            yyyy: this.getFullYear(),
            mm: ("0" + (this.getMonth() + 1)).slice(-2),
            dd: ("0" + this.getDate()).slice(-2),
            hh: ("0" + this.getHours()).slice(-2),
            MM: ("0" + this.getMinutes()).slice(-2),
            ss: ("0" + this.getSeconds()).slice(-2),
        };

        let result = fromaDate;

        for (const replase in replaces) {
            result = result.replace(replase, replaces[replase])
        }

        return result;
    };

    function updateDateTime(){
        let now = new Date();

        day.textContent = now.fromaDate("dd")
        month.textContent = now.fromaDate("mm")
        year.textContent = now.fromaDate("yyyy")

        hours.textContent = now.fromaDate("hh")
        minutes.textContent = now.fromaDate("MM")
        seconds.textContent = now.fromaDate("ss") 
    }

    updateDateTime();
    setInterval(updateDateTime, 100)