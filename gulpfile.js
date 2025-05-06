const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const sourcemaps = require('gulp-sourcemaps');
const uglify = require('gulp-uglify');
const obfuscate = require('gulp-obfuscate');
const imagemin = require('gulp-imagemin');

function compressImages() {
    return gulp.src('./images/*')
    .pipe(imagemin())
    .pipe(gulp.dest('./build/images'));
}

function compileJS () {
    return gulp.src('./scripts/*.js')
    .pipe(uglify())
    .pipe(obfuscate())
    .pipe(gulp.dest('./build'));
}

function compileSass() {
    return gulp.src('./source/main.scss')
    .pipe(sourcemaps.init())
    .pipe(sass({
        style: 'compressed'
    }))
    .pipe(sourcemaps.write(''))
    .pipe(gulp.dest('./build'));
}

exports.default = function() {
    gulp.watch('./source/main.scss', gulp.series(compileSass));
    gulp.watch('./scripts/*.js', gulp.series(compileJS));
    gulp.watch('./images/*', gulp.series(compressImages));
};
