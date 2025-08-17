const ProgressUtility = (props) => {
    const { action, blockArray, pageCompletionDto } = props;

    switch (action) {
        case "progressBlock":
            return ProgressUtility.progress(blockArray);
        case "progressCompletionBar":
            return ProgressUtility.progress(pageCompletionDto);
        default:
            return null;
    }
};

ProgressUtility.progress = (dtoArray) => {
    const completed = dtoArray.filter(
        (currentDto) => currentDto.status === "COMPLETE"
    );
    if (dtoArray.length > 0) {
        return Math.floor((completed.length / dtoArray.length) * 100);
    }
    return 0;
};

export default ProgressUtility;
