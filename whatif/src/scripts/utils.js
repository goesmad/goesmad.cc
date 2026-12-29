export default {

    beautifyNumber: function (number) {
        const rounded = Math.round(number);

        // Millions: X.XXM (2 decimals)
        if (rounded >= 1000000) {
            return (rounded / 1000000).toFixed(4) + 'M';

        // 3-digit thousands: XK (no decimals)
        } else if (rounded >= 100000) {
            return Math.round(rounded / 1000) + 'K';

        // 1- or 2-digit thousands: X.XK (1 decimal)
        } else if (rounded >= 1000) {
            return (rounded / 1000).toFixed(2) + 'K';

        // Below 1000: no decimals
        } else {
            return rounded.toString();
        }
    }
}