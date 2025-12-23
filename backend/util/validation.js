function isValidText(value) {
  return value && value.trim().length > 0;
}

function isValidDate(value) {
  // console.log(value);
  const date = new Date(value);
  // console.log(date);
  return value && date !== 'Invalid Date';
}

function isValidImageUrl(value) {
  return value && value.startsWith('http');
}

exports.isValidText = isValidText;
exports.isValidDate = isValidDate;
exports.isValidImageUrl = isValidImageUrl;
