/**
 * Update a GlobalContext Array
 * @name ContextUpdate
 * @param {[]} payload
 * @param {[]} updateArray
 * @constructor
 */
const ContextUpdate = ({ payload, updateArray }) => {
    const newPayload = !Array.isArray(payload) ? [payload] : payload;
    const newUpdateArray = updateArray || [];

    const getUpdatedTarget = () => {
        const map = new Map();
        newUpdateArray.forEach((item) => map.set(item.key, item));
        newPayload.forEach((item) =>
            map.set(item.key, {
                ...map.get(item.key),
                ...item
            })
        );

        return Array.from(map.values());
    };

    return getUpdatedTarget();
};

export default ContextUpdate;
