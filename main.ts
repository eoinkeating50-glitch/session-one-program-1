let response = ""

// 1. Set Pin 0 (TX) and Pin 1 (RX) to talk to OBLOQ at 9600 baud
serial.redirect(SerialPin.P0, SerialPin.P1, BaudRate.BaudRate9600)
basic.pause(2000)

// 2. Send Wi-Fi credentials directly to OBLOQ (replace with your 2.4GHz Wi-Fi)
serial.writeLine("|2|1|YOUR_WIFI_NAME,YOUR_WIFI_PASSWORD|")
basic.pause(8000)

// 3. Check weather every 30 minutes
basic.forever(function () {
    // Request today's weather code from Open-Meteo over HTTP
    serial.writeLine("|3|1|http://api.open-meteo.com/v1/forecast?latitude=53.34&longitude=-6.26&daily=weather_code&forecast_days=1|")
    basic.pause(3000)
    response = serial.readString()

    if (
        response.includes("[51]") || response.includes("[53]") || response.includes("[55]") ||
        response.includes("[61]") || response.includes("[63]") || response.includes("[65]") ||
        response.includes("[80]") || response.includes("[81]") || response.includes("[82]") ||
        response.includes("[95]")
    ) {
        basic.showIcon(IconNames.Umbrella)
        pins.digitalWritePin(DigitalPin.P2, 1)
    } else {
        basic.showIcon(IconNames.Happy)
        pins.digitalWritePin(DigitalPin.P2, 0)
    }

    basic.pause(1800000)
})
