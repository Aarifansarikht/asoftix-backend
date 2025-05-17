import fs from "fs";

const deleteLocalFile = (localFilePath) => {
  fs.unlink(localFilePath, (err) => {
    if (err) {
      console.error(`Error deleting file: ${localFilePath}`, err);
    }
  });
};

export { deleteLocalFile };
