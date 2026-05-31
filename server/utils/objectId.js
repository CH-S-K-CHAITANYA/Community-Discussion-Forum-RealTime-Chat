const idsEqual = (left, right) => left?.toString() === right?.toString();

const hasObjectId = (items = [], id) =>
  items.some((item) => idsEqual(item, id));

module.exports = {
  idsEqual,
  hasObjectId,
};
